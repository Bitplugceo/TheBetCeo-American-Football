/* PART of index.html. */
/* Design: Run answers at once. Pressed while the match is still loading it is remembered and runs the moment the stats
   are in; after AF_RUN_WAIT_MS it runs with what is there, so it can never hang. */
let g_afLoad = null, g_afRunQueued = 0;
const AF_RUN_WAIT_MS = 12000;
function afHomeEligible(rows, lg, A, B) {
  if (!rows || !lg) return null;
  const held = trackerCorrelationBlock(lg, A, B);
  return rows.map((p) => {
    if (p.pick === "NO PLAY") return p;
    const why = held[p.marketKey];
    return why ? Object.assign({}, p, { pick: "NO PLAY", grade: "NaN", blockedPick: p.pick, reason: why }) : p;
  });
}
/* Owner's order of 30 Dec 2026: a chosen match that is predicted already shows its table by itself, as if Run was pressed. Until Run is pressed it is only shown: no pick is saved and the learner writes nothing. */
let g_afShown = null;
function afOnlyShown() { return !!g_afShown && g_afShown === AppState.fixture; }
function afShowPredicted(f) {
  if (window.AF_SHADOW || AppState.fixture !== f || g_afRunFor === f || !AF_ACTIVE_MARKETS.some((mk) => afNewestSaved(afIdsOf(f), mk))) return;
  g_afShown = f; afRequestRun().catch((e) => reportSoftFailure("show-predicted", e));
}
/* the Run button */
let g_afRunFor = null;
function afRunPressed() { g_afShown = null; g_afRunFor = AppState.fixture; return afRequestRun(); }
function afRequestRun() {
  const f0 = AppState.fixture, lf0 = AppState.lastFetch, id = ++g_afRunQueued, gen = window.__afMatchGen || 0;
  if (!g_afLoad && f0 && lf0 && lf0.failed) { const load = withErrorBoundary(fetchStats, "fetchStats_runRetry")(); g_afLoad = { f: f0, load }; load.then(() => { if (g_afLoad && g_afLoad.load === load) g_afLoad = null; }); }
  const L = g_afLoad;
  if (!L || L.f !== AppState.fixture) { runEngine(); return Promise.resolve(true); }
  const table = document.getElementById("results"), saved = afHomeEligible(afSavedRowsFor(L.f, AppState.odds, curLeague()), curLeague(), L.f.home, L.f.away);
  if (table && saved) { table.style.display = "table"; table.innerHTML = "<tr><th>Pick</th><th>Projection</th><th>Edge</th><th>Model Grade</th><th>Prediction</th></tr>"; renderRows(table, saved, curLeague(), L.f.home, L.f.away, leagueStats(curLeague())); }
  else if (table) { table.style.display = "table"; table.innerHTML = '<tr><td colspan="5"><span class="spinner"></span>Predicting as soon as the last 10 are in…</td></tr>'; }
  return Promise.race([L.load, new Promise((r) => setTimeout(r, AF_RUN_WAIT_MS))]).then(() => { if (id !== g_afRunQueued || AppState.fixture !== L.f || gen !== (window.__afMatchGen || 0)) return false; runEngine(); return true; });
}
window.afRequestRun = afRequestRun;
function relabel() {
  const a = String((document.getElementById("teamAName") || {}).value || "").trim() || "Home team", b = String((document.getElementById("teamBName") || {}).value || "").trim() || "Away team";
  [["aFTH2H", a, "points"], ["bFTH2H", b, "points"], ["a1HH2H", a, "1st half points"], ["b1HH2H", b, "1st half points"]].forEach((x) => { const el = document.getElementById(x[0]); if (el) { el.placeholder = x[1] + " " + x[2] + " in H2H, newest first"; el.setAttribute("aria-label", x[1] + " " + x[2] + " in H2H, newest to oldest, max " + AF_CONFIG.h2hMax); } });
  const ha = document.getElementById("teamAHead"), hb = document.getElementById("teamBHead");
  if (ha) ha.textContent = a + " - Overall"; if (hb) hb.textContent = b + " - Overall";
}

let g_afFetchBound = null;
function afBoundNames() {
  const f = AppState.fixture, lf = AppState.lastFetch;
  if (f) return [normName(f.home), normName(f.away)];
  if (lf) return [normName(lf.A), normName(lf.B)];
  if (g_afFetchBound) return [g_afFetchBound.a, g_afFetchBound.b];
  return null;
}
function afInvalidateMatchup() {
  window.__afMatchGen = (window.__afMatchGen || 0) + 1;
  g_afFetchBound = null;
  AppState.fixture = null; AppState.lastFetch = null; AppState.hist = null; AppState.h2hSets = null; AppState.odds = null; AppState.sportyEvent = null; AppState.marketSnapshot = null;
  setVal("fixtureSelect", "");
  [["aAutoTag", false], ["bAutoTag", false], ["h2hAutoTag", false], ["mAutoTag", false]].forEach((x) => setTag(x[0], x[1]));
  ["a", "b"].forEach((side) => PLAYER_FIELDS.forEach((field) => setVal(side + field, "")));
  AF_H2H_IDS.concat(AF_ALL_LINE_INPUTS).forEach((id) => setVal(id, ""));
  ["aIntegrityTag", "bIntegrityTag"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = ""; });
  ["fetchStatus", "marketAutoStatus"].forEach((id) => setStatus(id, ""));
}
