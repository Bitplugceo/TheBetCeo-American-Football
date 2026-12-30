/* PART of index.html. */
const AF_MODEL_VERSION = "af-" + AFFormula.ID + "-" + afRatings.RATING_ID;
const AF_DATA_VERSION = "any";
function noPlay(market, line, proj, reason, extra) { return Object.assign({ marketKey: market, name: (AF_MARKETS[market] || {}).label || market, line, proj, edge: NaNv, prob: NaNv, pick: "NO PLAY", grade: "NaN", reason }, extra || {}); }
function readTeam(s) {
  const pf = parseSeries(s + "FTScored"), pa = parseSeries(s + "FTAllowed"), pf1 = parseSeries(s + "1HScored"), pa1 = parseSeries(s + "1HAllowed");
  const okFT = pf.length > 0 && pf.length === pa.length && seriesValid(pf) && seriesValid(pa);
  const okH1 = pf1.length === pf.length && pa1.length === pa.length && pf1.concat(pa1).every((x) => Number.isNaN(x) || Number.isSafeInteger(x) && x >= 0);
  const n = okFT ? Math.min(pf.length, AF_CONFIG.lastN) : 0, games = [];
  for (let i = 0; i < n; i++) games.push({ id: "typed" + i, t: NaNv, home: null, ns: false, pf: pf[i], pa: pa[i], pf1: okH1 && Number.isSafeInteger(pf1[i]) ? pf1[i] : NaNv, pa1: okH1 && Number.isSafeInteger(pa1[i]) ? pa1[i] : NaNv, oppPF: NaNv, oppPA: NaNv, oppPF1: NaNv, oppPA1: NaNv });
  return { ok: okFT, n, games, h1: okH1 };
}
/* Design: The formula (shared/af-formula.js) starts from the bookmaker's own lines and moves them only as far as past games have shown our ratings to be right. R: the game's rating
   from afRatings.find, lines: every main line on offer, start: the kickoff. */
function computeModel(lk, R, lines, start) {
  if (!R) return null; const only = {}; AF_ACTIVE_MARKETS.forEach((mk) => { const q = lines && lines[mk]; if (q && isFiniteVal(q.line)) only[mk] = Number(q.line); });
  const m = AFFormula.honest(lk, { t: R.t, d: R.d }, only, Math.max(0, (Number(start) || Date.now()) - Date.now()) / 36e5, R.trust); if (!m) return null;
  return { honest: m, lk, open: R.open, from: AFFormula.PLAY.from, ours: { t: R.t, d: R.d, n: R.n }, book: { t: m.book.t, d: m.book.d }, t: m.t, d: m.d };
}
/* why a market is not played yet, from the daily replay of the past seasons */
function afShutWhy(open, lk, mk) {
  const x = open && open[lk] && open[lk][mk], pc = (v) => (100 * v).toFixed(1) + "%";
  if (Array.isArray(x) && x[1] < 100) return AF_MARKETS[mk].label + " is not played in this league yet: only " + x[1] + " such picks on past games, 100 are needed to judge it. It opens by itself once there are enough and 52.4% of them won.";
  return AF_MARKETS[mk].label + " is not played in this league yet: on past games " + (Array.isArray(x) && x[1] > 0 ? pc(x[2]) + " of " + x[1] + " such picks won" + (x[3] > 0 ? " (" + pc(x[4]) + " of the newest " + x[3] + ")" : "") + ", 52.4% is needed." : "its picks did not win enough.") + " It opens by itself once it does.";
}
const AF_THRESH_CACHE = "AF_THRESH_CACHE_V1";
const AF_THRESH_MAX_AGE_MS = 7 * 86400000;
let g_afThresh = (() => {
  try {
    const v = JSON.parse(localStorage.getItem(AF_THRESH_CACHE) || "null");
    if (!v || v.schema !== 3 || v.modelVersion !== AF_MODEL_VERSION || v.dataVersion !== AF_DATA_VERSION || !isFiniteVal(v.at) || Date.now() - Number(v.at) > AF_THRESH_MAX_AGE_MS || Number(v.at) > Date.now() + 60000 || !v.thresholds || typeof v.thresholds !== "object") return null;
    return v;
  } catch (_e) { return null; }
})();
/* an answer within 15 seconds, or a fault: a request that hangs never holds the others up */
function afSoon(p) { return typeof setTimeout === "function" ? Promise.race([p, new Promise((_r, no) => setTimeout(() => no(new Error("no answer in time")), 15000))]) : p; }
function afTakeThresholds(j) {
  if (j && j.ok && j.modelVersion === AF_MODEL_VERSION && (j.dataVersion === AF_DATA_VERSION || j.dataVersion === "any") && j.thresholds && typeof j.thresholds === "object") { g_afThresh = { schema: 3, at: Date.now(), modelVersion: AF_MODEL_VERSION, dataVersion: AF_DATA_VERSION, thresholds: j.thresholds, changelog: Array.isArray(j.changelog) ? j.changelog : [], rules: j.rules || null, counts: j.counts || null, tunedAt: Number(j.at) || null }; try { localStorage.setItem(AF_THRESH_CACHE, JSON.stringify(g_afThresh)); } catch (_e) {} }
  else if (j && j.ok === false) window.__afLearnStatus = { at: Date.now(), message: j.message || j.error || "", rules: j.rules || null };
  else if (j && j.ok && j.modelVersion !== AF_MODEL_VERSION) window.__afLearnStatus = { at: Date.now(), message: "The learner's figures are for another model version (" + j.modelVersion + "); this page keeps its own thresholds until rows for this version settle.", counts: null };
}
async function loadWorkerThresholds() {
  try { afTakeThresholds(await afSoon(fetch(AF_WORKER_URL + "/af/thresholds", { cache: "no-store" }).then((r) => r.json()))); } catch (e) { reportSoftFailure("worker-thresholds", e); }
}
/* Design: Settled NO PLAY games with lines count toward the learner; it changes its settings by itself and shows a
   change log. */
const AF_LEARN_Q = "AF_LEARN_Q_V1", AF_LEARN_MAX = 400;
