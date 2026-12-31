/* PART of index.html. */
function afEdgeBase(L, market) {
  const b = AF_BASE_EDGE[L && L.key] || AF_BASE_EDGE[leagueKeyOf(L && L.league)] || AF_BASE_EDGE.nfl;
  return Number(b[market]) || 3;
}
function afLearnLoad() { try { const q = JSON.parse(localStorage.getItem(AF_LEARN_Q) || "{}"); return q && typeof q === "object" && !Array.isArray(q) ? q : {}; } catch (_e) { return {}; } }
function afLearnRecord(f, L, bo, mk, p, info) {
  try {
    if (!f || !f.eventId || !(Number(f.start) > Date.now()) || !p || !L || !AF_MARKETS[mk]) return false;
    if (!/^\d+$/.test(String(f.espnId || "")) || !/^\d+$/.test(String(f.homeEspn || "")) || !/^(nfl|ncaaf)$/.test(String(f.lk || ""))) return false;
    if (!isFiniteVal(p.line) || !isFiniteVal(p.edge) || !isFiniteVal(p.proj)) return false;
    const thr = Number(effectiveEdge(L, mk)), base = Number(afEdgeBase(L, mk)), need = Number(p.needEdge) > 0 ? Number(p.needEdge) : thr;
    if (!(thr > 0) || !(base > 0) || !(need > 0)) return false;
    const play = p.pick !== "NO PLAY" && info && info.play === true;
    const capped = p.far === true || p.broken === true;
    const sbId = [f.bookEventId, f.eventId, f.sourceEventId].map((x) => String(x || "")).find((x) => /^sr:match:/i.test(x)) || String(f.eventId);
    const row = { id: sbId.toLowerCase(), mk, t: Number(f.start), line: Number(p.line), edge: Number(p.edge), need, thr, base, proj: Number(p.proj), play, shut: p.shut === true,
      use: !capped && !(info && info.blocked), lg: L.league, lk: String(f.lk), espnId: String(f.espnId), hid: String(f.homeEspn),
      mode: engineRule.tag(), mv: AF_MODEL_VERSION, src: window.AF_SHADOW || window.__afShadowRun ? "shadow" : (info && info.src) || "app", at: Date.now(), fin: info && info.fin || null };
    afSavedPut([row]);
    const q = afLearnLoad(); q[row.id + "|" + mk] = row;
    const ks = Object.keys(q); if (ks.length > AF_LEARN_MAX) ks.sort((a, b) => q[a].at - q[b].at).slice(0, ks.length - AF_LEARN_MAX).forEach((k) => delete q[k]);
    localStorage.setItem(AF_LEARN_Q, JSON.stringify(q)); return true;
  } catch (_e) { return false; }
}
/* Design: saved predictions. Every prediction, NO PLAY included, is kept on this device and (through the learner rows) on
   the worker, where the whole-slate run puts them too. A saved prediction is shown again without predicting while nothing
   it was made from has changed: same main line, same mode, model and minimum edge, same league-pause state, under
   AF_SAVED_MAX_AGE_MS old, and the match has not started. */
const AF_SAVED_KEY = "AF_SAVED_PRED_V1", AF_SAVED_MAX_AGE_MS = 6 * 3600000, AF_SAVED_PULL_MS = 10 * 60000;
let g_afSaved = null, g_afSavedPullAt = 0;
function afSavedMap() { if (!g_afSaved) { try { const v = JSON.parse(localStorage.getItem(AF_SAVED_KEY) || "{}"); g_afSaved = v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch (_e) { g_afSaved = {}; } } return g_afSaved; }
/* a pick that was tracked before the DQ was saved shows that of its newest saved prediction */
/* a game can be saved under more than one form of its number: the newest prediction counts */
function afNewestSaved(ids, mk) { const m = afSavedMap(); return ids.map((id) => m[id + "|" + mk]).filter((y) => y && y.fin).sort((a, b) => Number(b.at) - Number(a.at))[0] || null; }
function afDqOf(p) { const ids = []; if (p && !p.dq) [p.bookEventId, p.eventId, p.sourceEventId].forEach((v) => { const b = String(v || "").trim().replace(/^sr:match:/i, ""); if (b) ids.push("sr:match:" + b, b); }); const x = ids.length ? afNewestSaved(ids, p.marketKey) : null; return p && p.dq || x && x.fin && x.fin.dq || null; }
function afSavedPut(rows) {
  const m = afSavedMap(), now = Date.now(); let n = 0;
  (rows || []).forEach((x) => { if (!x || !x.id || !x.mk || !x.fin || typeof x.fin !== "object" || !(Number(x.t) > now) || !(Number(x.at) > 0 && Number(x.at) <= now + 3600000)) return; const k = x.id + "|" + x.mk; if (!m[k] || Number(x.at) > Number(m[k].at)) { m[k] = x; n++; } });
  Object.keys(m).forEach((k) => { if (!(Number(m[k].t) > now) || !(now - Number(m[k].at) <= AF_SAVED_MAX_AGE_MS) || Number(m[k].at) > now + 3600000) { delete m[k]; n++; } });
  if (n) { try { localStorage.setItem(AF_SAVED_KEY, JSON.stringify(m)); } catch (_e) {} }
  return n;
}
async function pullSavedPredictions(force) {
  if (!force && Date.now() - g_afSavedPullAt < AF_SAVED_PULL_MS) return 0;
  g_afSavedPullAt = Date.now();
  try { const j = await afSoon(fetch(AF_WORKER_URL + "/af/predictions", { cache: "no-store" }).then((r) => r.json())); return j && j.ok ? afSavedPut(j.rows) : 0; }
  catch (e) { reportSoftFailure("saved-predictions", e); return 0; }
}
/* Design: has one of the teams played since a prediction was saved? The file with the ratings names the last five games of both and is made anew every day */
/* LOCKED NOTE #12: chosen by the owner, see LOCKED-NOTES.md. */
function afPlayedSince(f, at) { const own = afRatings.games(f); return !!own && [own.gH, own.gA].some((l) => l.some((g) => g.t + 3.5 * 3600000 > Number(at))); }
/* the games behind the numbers of the chosen match, in the small list under the boxes */
function afShowGames(f, d, A, B) {
  try {
    if (!d) { GamesUsed.show(null); return; }
    const start = Number(f.start) || Date.now(), names = (afRatings.state.file || {}).names || {}, marks = {}, side = (s, name, l) => {
      const rows = l.map((g) => ({ t: g.t, done: true, home: g.ns ? null : g.home, opp: g.oppName || names[g.opp] || "", my: g.pf, their: g.pa })); marks[s] = { all: GamesUsed.season(rows, start) };
      return { name, rest: GamesUsed.rest(rows, start), rows, notes: rows.length < AF_CONFIG.lastN ? ["Only " + rows.length + " finished games are known."] : [] };
    }, sides = [side("a", A, d.gH), side("b", B, d.gA)];
    GamesUsed.show(document.getElementById("h2hSection"), { about: "The last five games of the regular season and the play-offs, also over the end of a season. Scores are final scores, overtime included, as the bookmaker counts them.", marks, sides, h2h: { rows: d.h2h.map((m) => ({ t: m.t, home: null, opp: A + " v " + B, my: m.home, their: m.away })), notes: [d.h2h.failed ? "A season of meetings did not load." : d.h2h.length < 2 ? "Fewer than two meetings are known, so the last five games decide alone." : ""] } });
    if (window.afUpdateSampleCountLabels) window.afUpdateSampleCountLabels(); /* the boxes were counted before the seasons were known */
  } catch (e) { engineDebug("the list of used games failed", { message: String(e && e.message || e) }); }
}
