/* PART of index.html. */
function afResultStatusForActual(p, actual) {
  const value = Number(actual), line = Number(p && p.line), side = String(p && p.side || "").toUpperCase();
  if (!Number.isInteger(value) || !Number.isFinite(line) || !["OVER", "UNDER"].includes(side)) return null;
  return value === line ? "push" : ((value > line) === (side === "OVER") ? "win" : "loss");
}
/* Design: the points that count for a pick in a running game, always the smaller of the two books (total, sum of the quarters); over = the first half is over. A handicap waits for the
   final. null when it can not be said for sure. r is a row of afLiveRow. */
function afCountNow(p, r) {
  if (!p || !r || r.done || r.void || r.st !== "in" || p.nowOff === true || !r.h || !r.a) return null;
  const isH = String(r.h.id) === String(p.hid); if (!isH && String(r.a.id) !== String(p.hid)) return null;
  const g = window.Decided.game({ part: r.period, h: r.ls[0], a: r.ls[1], H: r.hs, A: r.as, of: 4 }), mk = p.marketKey; if (!g) return null;
  const c = mk === "h1" ? g.read(1, 2) : mk === "ft" || mk === "tth" || mk === "tta" ? g.total() : null; if (!c) return null;
  const home = isH ? c.h : c.a, away = isH ? c.a : c.h;
  return { n: mk === "tth" ? home : mk === "tta" ? away : c.n, text: home + " - " + away, over: c.over || (mk === "h1" && r.half === true && r.period === 2), firm: c.firm };
}
/* Design: a pick is settled as soon as its market is decided: the line was passed, or the first half is over. The final checks it once more (awaitFinal). */
function afSettleLive(p, r) {
  const D = window.Decided, c = afCountNow(p, r), key = [p.eventId, p.marketKey, p.line, p.side].join("|"), st = c ? D.grade(p.side, p.line, c.n, c.over) : "";
  if (p.awaitFinal === true) {
    if (!c) return false; if (st === p.resultStatus) { D.forget("back|" + key); if (!p.soFar || p.soFar === c.text + " so far") return false; p.soFar = c.text + " so far"; return true; }
    if (!D.sure("back|" + key, "wrong", 0)) return false;
    /* two looks a minute apart: the score was taken back, the pick is open again */
    D.forget("back|" + key); D.forget(key); p.resultStatus = "pending"; p.actual = NaNv; ["settledAt", "settledBy", "awaitFinal", "soFar", "score"].forEach((k) => { delete p[k]; }); return true;
  }
  if (p.resultStatus !== "pending") return false;
  if (!st) { if (c) D.forget(key); return false; }
  if (!c.firm && !D.sure(key, c.n > Number(p.line) ? "past" : "over " + c.n, c.n)) return false;
  p.resultStatus = st; p.settledAt = Date.now(); p.awaitFinal = true;
  /* a score still running is only shown, the real number comes with the final */
  if (c.over) { p.actual = c.n; p.score = c.text; p.settledBy = "live (1st half over)"; } else { p.actual = NaNv; p.soFar = c.text + " so far"; p.settledBy = "live (line passed)"; }
  return true;
}
/* the server calls the game void: a bet that was decided before that stands, and is not waited for any longer */
function afDecidedStands(p) { delete p.awaitFinal; delete p.soFar; p.settledBy = "live (decided before the game was stopped)"; }
/* the final has the last word on a pick settled while the game was running */
function afFinalizeEarly(p, actual, by, score) {
  const st = afResultStatusForActual(p, actual); if (!st) return false;
  if (st !== p.resultStatus) { engineDebug("early result corrected by the final", { signature: p.signature, was: p.resultStatus, now: st, actual }); p.resultStatus = st; p.settledAt = Date.now(); }
  p.actual = Number(actual); if (afScoreOk(score)) p.score = score; else delete p.score; p.settledBy = by; delete p.awaitFinal; delete p.soFar; return true;
}
const g_afSettleConflictSeen = new Set();
async function autoSettle(force) {
  const pend = g_tracker.picks.filter((p) => (p.resultStatus === "pending" || p.awaitFinal === true) && p.nowOff !== true && (force ? Date.now() > p.eventDate + 5 * 60000 : Date.now() > p.eventDate + 3 * 3600000)); if (!pend.length) return;
  let changed = false;
  try {
    const key = localStorage.getItem("AF_SYNC_KEY") || ""; const r = await fetch(AF_WORKER_URL + "/af/picks?since=" + (Math.min.apply(null, pend.map((p) => Number(p.eventDate) || Date.now())) - 86400000), { signal: AbortSignal.timeout(15000), headers: key ? { "X-AF-Key": key } : {} }); const j = await r.json();
    const bySig = new Map(); ((j && j.rows) || []).forEach((x) => { if (!x || x.sig == null) return; const g = bySig.get(x.sig); if (g) g.push(x); else bySig.set(x.sig, [x]); });
    const m = new Map();
    bySig.forEach((group, sig) => {
      const decisive = group.filter((x) => { const s = String(x && x.status || "").toLowerCase(); return s !== "" && s !== "pending"; });
      if (!decisive.length) return;
      const first = decisive[0], fs = String(first.status).toLowerCase(), num = (v) => (v == null || v === "" ? NaN : Number(v)), fa = num(first.actual);
      const agree = decisive.every((x) => { const s = String(x.status).toLowerCase(), a = num(x.actual); return s === fs && (fs === "void" || a === fa || (Number.isNaN(a) && Number.isNaN(fa))); });
      if (agree) m.set(sig, first);
      else { engineDebug("worker settlement conflict: duplicate rows disagree — discarded", { signature: sig }); if (!g_afSettleConflictSeen.has(sig)) { g_afSettleConflictSeen.add(sig); addIssue("Worker settlement conflict for " + sig + ": settle it by hand."); } }
    });
    pend.filter((p) => AF_MARKETS[p.marketKey]).forEach((p) => {
      const x = m.get(p.signature), st = String(x && x.status || "").toLowerCase(); if (!x || !st || st === "pending") return;
      if (st === "void") { if (p.awaitFinal === true) { afDecidedStands(p); changed = true; return; } p.resultStatus = "void"; p.actual = NaNv; p.settledAt = Date.now(); p.settledBy = "worker"; changed = true; return; }
      /* a result typed by hand on another device without a score: the result counts, the score stays empty */
      if ((x.actual == null || x.actual === "") && ["win", "loss", "push"].includes(st)) { if (p.awaitFinal === true) return; p.resultStatus = st; p.actual = NaNv; p.settledAt = Date.now(); p.settledBy = "worker"; changed = true; return; }
      const actual = Number(x.actual), expected = afResultStatusForActual(p, actual);
      if (["win", "loss", "push"].includes(st) && Number.isInteger(actual) && (p.marketKey === "hcp" || actual >= 0) && expected === st) {
        if (p.awaitFinal === true) { changed = afFinalizeEarly(p, actual, "worker-validated", x.score) || changed; return; }
        p.resultStatus = expected; p.actual = actual; if (afScoreOk(x.score)) p.score = x.score; p.settledAt = Date.now(); p.settledBy = "worker-validated"; changed = true;
      } else engineDebug("worker settlement rejected: invalid score/status/line combination", { signature: p.signature, workerStatus: st, actual: x.actual, expectedStatus: expected });
    });
  } catch (e) { reportSoftFailure("worker-settle", e); }
  const left = pend.filter((x) => (x.resultStatus === "pending" || x.awaitFinal === true) && /^\d+$/.test(String(x.espnId || "")) && /^\d+$/.test(String(x.hid || "")) && /^(nfl|ncaaf)$/.test(String(x.lk || x.leagueKey || "")) && Date.now() < x.eventDate + 9 * 86400000);
  const groups = new Map();
  left.forEach((p) => { const lk = String(p.lk || p.leagueKey), d = new Date(Number(p.eventDate) - 5 * 3600000).toISOString().slice(0, 10), k = lk + "|" + d; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p); });
  await Promise.all([...groups].map(async ([k, ps]) => {
    try {
      const [lk, d] = k.split("|"), from = new Date(Date.parse(d + "T00:00:00Z") - 86400000).toISOString().slice(0, 10), to = new Date(Date.parse(d + "T00:00:00Z") + 86400000).toISOString().slice(0, 10);
      const j = await fetchJson(AF_WORKER_URL + "/af/finals?league=" + lk + "&from=" + from + "&to=" + to, "ESPN finals (AF worker)", 10 * 60000, 15000);
      const byId = new Map(((j && j.rows) || []).map((r) => [String(r.id), r]));
      ps.forEach((p) => { const r = byId.get(String(p.espnId)); if (r && settlePick(p, r)) changed = true; else engineDebug("auto-settle: no ESPN final yet for " + p.eventId + " — left pending, will retry"); });
    } catch (e) { engineDebug("auto-settle miss " + k, { e: e.message }); }
  }));
  if (changed) { trackerSave(); renderTracker(); }
}
const g_liveGameStatus = new Map();
let _liveClockPollTimer = null;
const afTrackerOpen = () => !document.hidden && !!document.getElementById("trackerModal")?.classList.contains("open");
const AF_LIVE_SLUG = { nfl: "nfl", ncaaf: "college-football" };
/* the picks whose game is on now; one settled while the game runs is followed until the final */
function afOnNow(now) { return g_tracker.picks.filter((p) => p && (p.resultStatus === "pending" || p.awaitFinal === true) && p.nowOff !== true && AF_LIVE_SLUG[String(p.lk || p.leagueKey || "")] && /^\d+$/.test(String(p.espnId || "")) && now > Number(p.eventDate) - 5 * 60000 && now < Number(p.eventDate) + 6 * 3600000); }
