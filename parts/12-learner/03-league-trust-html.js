/* PART of index.html. */
function afIdsOf(f) { const ids = []; [f.bookEventId, f.eventId, f.sourceEventId].forEach((x) => { const s = String(x || ""); if (!s) return; ids.push(s); const bare = s.replace(/^sr:match:/, ""); if (bare && bare !== s) ids.push(bare); if (/^\d+$/.test(s)) ids.push("sr:match:" + s); }); return ids; }
function afSavedRowsFor(f, lines, lg) {
  if (!f || !lines || !lg || lines.manual || !(Number(f.start) > Date.now())) return null;
  const m = afSavedMap(), now = Date.now(), L = { league: lg.name, key: lg.key }, mode = engineRule.tag(), paused = !!afLeaguePausedWhy(lg.name), out = [];
  const ids = afIdsOf(f);
  for (const mk of AF_ACTIVE_MARKETS) {
    const q = lines[mk]; if (!q) continue;
    const x = afNewestSaved(ids, mk), z = x && x.fin;
    if (x && x.hid && f.homeEspn && String(x.hid) !== String(f.homeEspn)) return null; /* another home team: predicted again */
    if (!z || x.mv !== AF_MODEL_VERSION || x.mode !== mode || Number(x.line) !== Number(q.line) || !(now - Number(x.at) <= AF_SAVED_MAX_AGE_MS) || afPlayedSince(f, x.at)) return null;
    if (Math.abs(Number(x.thr) - Number(effectiveEdge(L, mk))) > 1e-3 || (paused ? z.pick : /^LEAGUE (PAUSED|TRUST NOT LOADED)/.test(String(z.why || "")))) return null;
    const p = { marketKey: mk, mk, name: AF_MARKETS[mk].label, line: Number(z.line), proj: Number(x.proj), edge: Number(z.edge), needEdge: Number(x.need), side: z.side, pSide: Number(z.p), pPush: Number(z.push) || 0, reason: String(z.why || ""), h2hEvidence: z.h2h || null, formEvidence: z.form || null, reach: z.reach || null, dq: z.dq || null, saved: true };
    if (!z.pick) { out.push(Object.assign(p, { pick: "NO PLAY", grade: "NaN" })); continue; }
    if (!PriceRule.price(z.paid)) return null; /* a pick saved without its price (before the owner's order of 31 December 2026): predicted again */
    const leg = Number(z.line) === Number(q.line) ? q : Number.isInteger(Number(q.line)) && Math.abs(Number(z.line) - Number(q.line)) === 0.5 ? afHalfLeg(q, Number(z.line), q.ladder) : null;
    /* a saved pick beside a .5 main line was made before the order "no buffer": it is predicted again */
    if (!leg || leg !== q && !(Number.isInteger(Number(q.line)) && Math.abs(Number(leg.line) - Number(q.line)) === 0.5)) return null;
    /* the price of this moment counts; when none is shown, the one it was made at */
    const shows = PriceRule.price(z.side === "OVER" ? leg.overPaid : leg.underPaid), paid = shows || PriceRule.price(z.paid); if (PriceRule.stops(Number(z.p), paid)) return null; /* it does not pay any more: predicted again */
    out.push(Object.assign(p, { pick: afPickText(mk, z.side, Number(z.line)), grade: z.grade, book: z.side === "OVER" ? leg.overBook : leg.underBook, pAdj: Number(z.p), paid, priceReceipt: afReceipt(mk, z.side, shows ? leg : Object.assign({}, leg, { from: null }), paid, leg === q) },
      leg === q ? {} : { midLine: Number(q.line), midPick: afPickText(mk, z.side, Number(q.line)), midEdge: Number(x.edge), bufferSteps: 0, bufferVersion: "AF-BUFFER-LINE-V1" }));
  }
  return out.length ? out : null;
}
function afFinalOf(p) {
  const n3 = (v) => (isFiniteVal(v) ? Math.round(Number(v) * 1000) / 1000 : null), hh = p.h2hEvidence;
  return { pick: p.pick !== "NO PLAY", grade: p.pick !== "NO PLAY" ? p.grade : "", side: p.side || "", line: Number(p.line), edge: n3(p.edge), p: n3(p.pSide), push: n3(p.pPush), paid: p.paid || undefined, dq: p.dq || null, reach: p.reach || null, why: String(p.reason || "").slice(0, 240),
    h2h: hh ? { status: hh.status, support: hh.support, against: hh.against, n: hh.n == null ? null : hh.n, required: hh.required } : null, form: p.formEvidence ? { status: p.formEvidence.status, text: String(p.formEvidence.text || "").slice(0, 120) } : null };
}
/* Design: A paused league is still predicted and still learnt from, so it can earn its way back. */
const AF_TRUST_KEY = "AF_LEAGUE_TRUST_V1";
let g_afTrust = (() => { try { const v = JSON.parse(localStorage.getItem(AF_TRUST_KEY) || "null"); return v && v.leagues && typeof v.leagues === "object" && !Array.isArray(v.leagues) && Date.now() - Number(v.fetchedAt || 0) < 6 * 3600000 ? v : null; } catch (_e) { return null; } })();
let g_afTrustAt = 0, g_afTrustP = null, g_afTrustTries = 0, g_afTrustT = null;
const afTrustKnown = () => !!(g_afTrust && g_afTrust.leagues && typeof g_afTrust.leagues === "object" && !Array.isArray(g_afTrust.leagues) && !(Date.now() - Number(g_afTrust.fetchedAt) > 6 * 3600000)); /* records older than six hours count as not loaded, also in a page that stays open */
/* Design: while the league records are missing every pick is held as NO PLAY, so they are asked for again after half a minute, not after a quarter of an hour, and what was held is predicted again as soon as they are there. */
function loadLeagueTrust(force) {
  if (g_afTrustP) return g_afTrustP;
  if (!force && Date.now() - g_afTrustAt < 15 * 60000) return Promise.resolve(g_afTrust);
  g_afTrustAt = Date.now();
  g_afTrustP = (async () => {
    let came = false;
    try {
      const ask = fetch(AF_WORKER_URL + "/af/league-trust", { cache: "no-store" }).then((r) => r.json());
      const j = await (typeof setTimeout === "function" ? Promise.race([ask, new Promise((_r, no) => setTimeout(() => no(new Error("the league records did not answer in time")), 15000))]) : ask);
      if (j && j.ok && j.leagues && typeof j.leagues === "object" && !Array.isArray(j.leagues)) { /* the learnt minimum edges come with the league records: no pick is made on the records without them */ afTakeThresholds(j.learnt); delete j.learnt; g_afTrust = Object.assign({}, j, { fetchedAt: Date.now() }); try { localStorage.setItem(AF_TRUST_KEY, JSON.stringify(g_afTrust)); } catch (_s) {} came = true; }
    } catch (e) { reportSoftFailure("league-trust", e); }
    g_afTrustP = null;
    if (g_afTrustT) { clearTimeout(g_afTrustT); g_afTrustT = null; }
    if (!afTrustKnown()) {
      const wait = Math.min(300000, 30000 * Math.pow(2, Math.min(4, g_afTrustTries++))); g_afTrustAt = Date.now() - 15 * 60000 + 30000;
      if (typeof setTimeout === "function") g_afTrustT = setTimeout(() => { g_afTrustT = null; loadLeagueTrust(true); }, wait);
    } else { g_afTrustTries = 0; if (came) afTrustCame(); }
    return g_afTrust;
  })();
  return g_afTrustP;
}
/* a prediction waits a moment for the records instead of being held for want of them */
function afTrustReady(ms) { return afTrustKnown() ? Promise.resolve(true) : Promise.race([loadLeagueTrust(false).then(afTrustKnown), new Promise((res) => setTimeout(() => res(afTrustKnown()), ms || 8000))]); }
/* held for want of the records, or for a pause that is over: true for the text of a reason that no longer holds */
function afHoldOver(text, league) { return afTrustKnown() && (/LEAGUE TRUST NOT LOADED/.test(text) || /LEAGUE PAUSED by the learner/.test(text) && !afLeaguePausedWhy(league)); }
function afTrustCame() {
  try { document.dispatchEvent(new CustomEvent("league-trust")); } catch (_e) {}
  try { const h = window.__afHeld; if (h && h.f && h.f === AppState.fixture && !window.AF_SHADOW && afHoldOver(h.why, h.lg)) { window.__afHeld = null; runEngine(); } } catch (_e) {}
}
function afLeaguePausedWhy(lg) {
  /*
     Unknown trust is not "unpaused" (audit issue 293): until the learner's records
     have loaded (no cache, or cache older than 6h), every league is held as NO PLAY
     shadow, so a paused league can never leak a real pick before the fetch lands. */
  if (!afTrustKnown()) { loadLeagueTrust(false); return "LEAGUE TRUST NOT LOADED YET: picks are held as NO PLAY (shadow) until the learner's league records arrive, so a paused league cannot give a real pick before they load."; }
  const l = g_afTrust.leagues[lg];
  if (!l || l.state !== "paused") return "";
  return "LEAGUE PAUSED by the learner: " + l.wins + "/" + l.plays + " (" + Math.round((l.hit || 0) * 100) + "% vs " + Math.round((l.be || 0) * 100) + "% needed), " + l.score + " points. Shadow since pause: " + (l.sincePlays || 0) + " plays, " + (l.sinceScore || 0) + " points.";
}
function afLeaguePauseGate(L, dec) {
  const why = afLeaguePausedWhy(L && L.league);
  if (!why || !dec || !dec.p || dec.gated || dec.p.pick === "NO PLAY") return dec;
  return { p: Object.assign({}, dec.p, { pick: "NO PLAY", grade: "NaN", reason: why + (dec.p.reason ? " " + dec.p.reason : ""), blockedPick: dec.p.pick }), hh: dec.hh, gated: true, paused: why };
}
/* Design: the Config lab of basketball and ice hockey; the server counts it with the league records (worker/config-lab.js). It only shows. */
function configLabHtml(list) {
  const E = escapeHtml, pct = (x) => Math.round(Number(x) * 1000) / 10 + "%";
  return (Array.isArray(list) ? list : []).filter((c) => c && typeof c === "object").map((c) => '<div class="row"><span>' + E(String(c.key)) + '<br><span class="muted">best ' + E(String(c.best)) + " " + pct(c.bestRate) + " (n" + Number(c.bestN) + ") vs " + E(String(c.worst)) + " " + pct(c.worstRate) + " (n" + Number(c.worstN) + ')</span></span><span class="tag ' + (c.proven ? "PROVEN" : "GATHERING") + '">' + (c.proven ? "PROPOSE" : "UNPROVEN") + "</span></div>").join("") || '<div class="muted">Needs history recorded under at least two different values of the same setting, 30+ results each.</div>';
}
function leagueTrustHtml() {
  const T = g_afTrust, E = escapeHtml;
  if (!T || !T.leagues) return '<div class="tracker-empty-note">League trust not loaded yet. The worker checks every league hourly.</div>';
  const R = Object.fromEntries(Object.entries(T.rules || {}).map(([k, v]) => [k, Number(v) || 0])), order = { paused: 0, probation: 1, trusted: 2, ok: 3, new: 4 };
  const lab = { paused: "⛔ PAUSED", probation: "🟡 PROBATION", trusted: "🟢 TRUSTED", ok: "OK", new: "NEW (learning)" };
  const rows = Object.keys(T.leagues).filter((k) => T.leagues[k] && typeof T.leagues[k] === "object" && !Array.isArray(T.leagues[k])).map((k) => Object.assign({ lg: k }, T.leagues[k])).sort((a, b) => ((order[a.state] ?? 9) - (order[b.state] ?? 9)) || ((b.plays || 0) - (a.plays || 0))).map((l) =>
    `<tr><td>${E(l.lg)}</td><td>${lab[l.state] || E(l.state)}</td><td>${E(l.plays)}</td><td>${Math.round((l.hit || 0) * 100)}% vs ${Math.round((l.be || 0) * 100)}%</td><td>${E(l.score)}</td><td>${E(TableView.shown(l.consistency))}${l.blocks ? " (" + Math.round((l.blockScore || 0) * 100) + "% of " + E(l.blocks) + " blocks)" : ""}</td><td>${l.state === "paused" || l.state === "probation" ? E(l.sincePlays || 0) + " plays · " + E(l.sinceScore || 0) + " pts" : "NaN"}</td></tr>`).join("");
  const log = (Array.isArray(T.log) ? T.log.filter((e) => e && typeof e === "object") : []).slice(0, 30).map((e) => `<tr><td>${E(fmtDT(e.at))}</td><td>${E(e.lg)}</td><td>${E(e.from)} → ${E(e.to)}</td><td>${E(e.why || "")}</td></tr>`).join("");
  return `<div class="tracker-analytics-heading"><div class="tracker-analytics-title">League trust</div><div class="tracker-analytics-subtitle">Automatic. Every hour each league's last ${R.WINDOW_DAYS || 60} days of settled plays are graded. A league with ${R.MIN_JUDGE || 20}+ plays that wins less than ${Math.round((R.MIN_WIN_RATE || 0.55) * 100)}% and whose 80% confidence hit rate stays below that, or that collapses over its last ${R.RECENT || 20} plays, is PAUSED: its picks show NO PLAY but it keeps predicting in the shadow. After ${R.REGAIN_PLAYS || 15}+ shadow plays at or above that rate it goes on PROBATION (picks back on); ${R.PROBATION_PLAYS || 15} good probation plays return it to OK, losing ${R.PROBATION_LOSS || 4} points pauses it again (a win earns about 0.8 point, a loss costs 1). Consistent = 60%+ of 10-play blocks at or above that rate.</div></div>
  <div class="tracker-report-table-wrap"><table class="tracker-report-table"><tr><th>League</th><th>State</th><th>Plays</th><th>Hit vs needs</th><th>Score</th><th>Consistency</th><th>Shadow since pause</th></tr>${rows || '<tr><td colspan="7">No settled plays yet.</td></tr>'}</table></div>
  <div class="tracker-report-table-wrap" style="margin-top:8px"><table class="tracker-report-table"><tr><th>When</th><th>League</th><th>Change</th><th>Why</th></tr>${log || '<tr><td colspan="4">No changes yet.</td></tr>'}</table></div>`;
}
let g_afLearnFlushAt = 0, g_afLearnBusy = false;
async function afLearnFlush(force) {
  if (g_afLearnBusy || (!force && Date.now() - g_afLearnFlushAt < 120000)) return { skipped: true };
  const q = afLearnLoad(), rows = Object.values(q).filter((r) => r && Number(r.t) > Date.now() - 864e5);
  if (!rows.length) { if (Object.keys(q).length) localStorage.setItem(AF_LEARN_Q, "{}"); return { sent: 0 }; }
  g_afLearnBusy = true; g_afLearnFlushAt = Date.now();
  try {
    const r = await fetch(AF_WORKER_URL + "/af/learn", { signal: AbortSignal.timeout(15000), method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rows: rows.slice(0, 400) }) });
    const j = await r.json().catch(() => null);
    if (r.ok && j && j.ok) { const cur = afLearnLoad(), later = new Set(Array.isArray(j.later) ? j.later.map(String) : []); /* too early for the server: they are sent again another day */ rows.slice(0, 400).forEach((x) => { const k = x.id + "|" + x.mk; if (cur[k] && cur[k].at === x.at && !later.has(k)) delete cur[k]; }); localStorage.setItem(AF_LEARN_Q, JSON.stringify(cur)); return { sent: rows.length, added: j.added, updated: j.updated, refused: j.refused }; }
    return { sent: 0, error: (j && j.error) || "HTTP " + r.status };
  } catch (e) { return { sent: 0, error: String(e && e.message || e) }; }
  finally { g_afLearnBusy = false; }
}
window.afLearnFlush = afLearnFlush;
