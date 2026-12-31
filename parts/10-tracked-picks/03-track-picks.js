/* PART of index.html. */
window.afOnePick = afOnePick;
function trackPicks(list, lg, A, B) {
  const f = AppState.fixture; if (!f || !f.eventId) { addIssue("Pick not tracked: no verified SportyBet fixture is selected."); return; }
  if (!(Number(f.start) > Date.now())) { addIssue("Pick not tracked: the match has already started."); return; }
  list.forEach((p) => {
    const sig = f.eventId + "|" + p.marketKey; const ex = g_tracker.picks.find((x) => x.signature === sig);
    const fields = { line: p.line, paid: p.paid || undefined, priceReceipt: p.priceReceipt || PriceReceipt.missing(p, "NO_PRICE_PASS_RECEIPT"), reach: p.reach || undefined, dq: p.dq || undefined, side: p.side, pick: p.pick, grade: p.grade, noHistory: p.noHistory === true, mv: AF_MODEL_VERSION, proj: isFiniteVal(p.proj) ? Math.round(p.proj * 10) / 10 : NaNv, edge: isFiniteVal(p.edge) ? Math.round(p.edge * 100) / 100 : NaNv, prob: isFiniteVal(p.pSide) ? Math.round(p.pSide * 1000) / 1000 : NaNv, midLine: isFiniteVal(p.midLine) ? p.midLine : undefined, midPick: p.midPick || undefined, bufferSteps: p.bufferSteps || undefined, isLock: !!p.isLock, lockOld: !!p.lockOld, lockNew: !!p.lockNew, lockRule: p.lockRule || undefined };
    /* the bookmaker moved its line, or a later run sees it otherwise: the one pick follows by itself (afOnePick), no second row */
    if (ex || afOnePick.firstPick([f.eventId, f.bookEventId, f.sourceEventId], p.marketKey)) return;
    g_tracker.picks.unshift(Object.assign({ signature: sig, rule: engineRule.tag(), eventId: f.eventId, leagueKey: lg.key, league: lg.name, homeTeam: A, awayTeam: B, pairKey: [normName(A), normName(B)].sort().join("|"), eventDate: f.start, createdAt: Date.now(), marketKey: p.marketKey, market: AF_MARKETS[p.marketKey].label, lk: lg.key, espnId: String(f.espnId || ""), hid: String(f.homeEspn || ""), sourceEventId: String(f.sourceEventId || ""), bookEventId: String(f.bookEventId || ""), sportyBetIds: Array.isArray(f.sportyBetIds) ? f.sportyBetIds.slice(0, 6) : [], resultStatus: "pending", actual: NaNv, build: AF_BUILD }, window.AF_SHADOW ? { src: "shadow", autoPick: true } : {}, fields));
  });
  trackerSave(); renderTracker(); syncPicksToWorker();
}
function afPickFingerprint(p) { try { return JSON.stringify(p, (k, v) => (k === "synced" ? undefined : v)); } catch (_e) { return null; } }
function afAckSyncedPicks(sent) {
  let acked = 0;
  sent.forEach((s) => { const cur = g_tracker.picks.includes(s.ref) ? s.ref : (s.sig ? g_tracker.picks.find((x) => x && x.signature === s.sig) : null); if (cur && s.fp !== null && afPickFingerprint(cur) === s.fp) { cur.synced = true; acked++; } });
  if (acked) trackerSave();
  return acked;
}
/* deletions the server has not heard of yet: { sig, eventDate, at } */
const AF_DEL_KEY = "AF_TRACKER_DELETED_OUT_V1";
let g_afDelMem = null;
function afDelOut(list) {
  if (list === undefined) { let stored = []; try { const j = JSON.parse(localStorage.getItem(AF_DEL_KEY) || "[]"); if (Array.isArray(j)) stored = j; } catch (_e) {}
    if (!g_afDelMem) return stored;
    const seen = new Set(stored.map((x) => x && x.sig + "|" + x.at)); return stored.concat(g_afDelMem.filter((x) => x && !seen.has(x.sig + "|" + x.at))); }
  g_afDelMem = list.slice(-5000);
  try { if (list.length) localStorage.setItem(AF_DEL_KEY, JSON.stringify(list.slice(-5000))); else localStorage.removeItem(AF_DEL_KEY); } catch (_e) {} return list;
}
async function afSendDeleted() {
  if (AF_TEST_MODE) return; const now = afDelOut().slice(0, 200); if (!now.length) return;
  const key = (() => { try { return localStorage.getItem("AF_SYNC_KEY") || ""; } catch (_e) { return ""; } })();
  const r = await fetch(AF_WORKER_URL + "/af/picks", { signal: AbortSignal.timeout(15000), method: "POST", headers: Object.assign({ "Content-Type": "application/json" }, key ? { "X-AF-Key": key } : {}), body: JSON.stringify({ deleted: now }), keepalive: true }), j = await r.json().catch(() => null);
  if (!r.ok || !j || !j.ok) throw new Error("the worker answered HTTP " + r.status);
  const sent = new Set(now.map((x) => x.sig + "|" + x.at)); afDelOut(afDelOut().filter((x) => !sent.has(x.sig + "|" + x.at)));
}
window.addEventListener("pagehide", () => { if (afDelOut().length) afSendDeleted().catch(() => {}); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && afDelOut().length) afSendDeleted().catch(() => {}); });
function afNoteDeleted(p) { if (!p || !p.signature || !(Number(p.eventDate) > 0)) return; afDelOut(afDelOut().concat({ sig: String(p.signature), eventDate: Number(p.eventDate), at: Date.now() })); afSendDeleted().catch((e) => { reportSoftFailure("pick-delete-sync", e); afSyncRetrySoon(); }); }
let g_afSyncRetry = null;
function afSyncRetrySoon() { if (g_afSyncRetry) return; g_afSyncRetry = setTimeout(() => { g_afSyncRetry = null; syncPicksToWorker(); }, 60000); }
function syncPicksToWorker() {
  if (AF_TEST_MODE) return;
  if (afDelOut().length) afSendDeleted().catch((e) => { reportSoftFailure("pick-delete-sync", e); afSyncRetrySoon(); });
  const picks = g_tracker.picks.filter((p) => !p.synced && p.eventId && AF_MARKETS[p.marketKey] && /^\d+$/.test(String(p.espnId || "")) && /^\d+$/.test(String(p.hid || ""))).slice(0, 100); if (!picks.length) return;
  const sent = picks.map((p) => ({ ref: p, sig: p.signature, fp: afPickFingerprint(p), snap: JSON.parse(JSON.stringify(p)) }));
  const key = (() => { try { return localStorage.getItem("AF_SYNC_KEY") || ""; } catch (_e) { return ""; } })();
  return fetch(AF_WORKER_URL + "/af/picks", { signal: AbortSignal.timeout(15000), method: "POST", headers: Object.assign({ "Content-Type": "application/json" }, key ? { "X-AF-Key": key } : {}), body: JSON.stringify({ picks: sent.map((s) => s.snap) }) })
    .then((r) => r.json().catch(() => null).then((j) => { if (!r.ok || !j || !j.ok) throw new Error("the worker refused the picks (HTTP " + r.status + ")"); window.__afSyncFailures = 0; afAckSyncedPicks(sent); if (g_tracker.picks.some((p) => !p.synced && p.eventId && AF_MARKETS[p.marketKey] && /^\d+$/.test(String(p.espnId || "")) && /^\d+$/.test(String(p.hid || "")))) afSyncRetrySoon(); }))
    .catch((e) => { window.__afSyncFailures = (window.__afSyncFailures || 0) + 1; reportSoftFailure("pick-sync", e); afSyncRetrySoon(); });
}
