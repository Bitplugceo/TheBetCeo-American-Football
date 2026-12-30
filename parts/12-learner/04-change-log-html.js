/* PART of index.html. */
function configText() { return AF_LEAGUE_LIST.map((l) => { const L = Object.assign({ league: l.name, key: l.key }, leagueStats(l) || {}); return [l.name, "games=" + (Number(L.n) || 0)].concat(AF_ACTIVE_MARKETS.map((mk) => AF_MARKETS[mk].label + " ±" + effectiveEdge(L, mk))).join(" | "); }).join("\n"); }
const AF_MK_NAME = Object.assign(Object.create(null), { "225": "Total", "68": "1st half", "227": "Home team", "228": "Away team", "223": "Handicap" });
function changeLogHtml() {
  /* Design: The learner counts each league and market on its own, NO PLAY rows included. */
  const T = g_afThresh || {}, log = T.changelog || [], counts = T.counts || {}, rules = T.rules || { minRows: 120 };
  const mkName = (m) => AF_MK_NAME[String(m)] || "NaN";
  const rows = log.slice(0, 50).map((e) => `<tr><td>${escapeHtml(fmtDT(e.at))}</td><td>${escapeHtml(TableView.shown(e.league))}</td><td>${mkName(e.market)}</td><td>${escapeHtml(TableView.shown(e.from))} → ${escapeHtml(TableView.shown(e.to))}</td><td>${escapeHtml(TableView.shown(e.action))}</td><td>${escapeHtml(TableView.shown(e.reason))}</td></tr>`).join("");
  const lv = (T.thresholds && T.thresholds.leagues) || {};
  const crow = Object.keys(counts).sort().flatMap((lk) => Object.keys(counts[lk]).sort().map((m) => { const c = counts[lk][m], v = lv[lk] && lv[lk][m] ? lv[lk][m].v : null;
    return `<tr><td>${escapeHtml(lk)}</td><td>${mkName(m)}</td><td>${c.n}/${rules.minRows || 120}</td><td>${c.plays}</td><td>${c.noPlays}</td><td>${v == null ? "page value" : "±" + escapeHtml(String(v))}</td><td>${escapeHtml(TableView.shown(c.status))}</td></tr>`; })).join("");
  const st = window.__afLearnStatus && !T.counts ? `<div class="tracker-empty-note">${escapeHtml(window.__afLearnStatus.message || "")}</div>` : "";
  return `<div class="tracker-analytics-heading"><div class="tracker-analytics-title">Learner change log</div><div class="tracker-analytics-subtitle">Automatic, nothing to approve. Checked every night at 03:25 WAT: needs ${rules.minRows || 120}+ settled rows with a SportyBet line in each league and market on its own (NO PLAY rows count), replays every minimum edge on a 0.25 grid on those games (what would have skipped the lost plays and played the winning NO PLAYs), keeps the best only if it also beats the current value on the newest 30% of games by a proven margin, and rolls it back if the next batch does worse.${T.tunedAt ? " Last check " + escapeHtml(fmtDT(T.tunedAt)) + "." : ""}</div></div>${st}
  <div class="tracker-report-table-wrap"><table class="tracker-report-table"><tr><th>League</th><th>Mkt</th><th>Settled rows</th><th>Plays</th><th>NO PLAY</th><th>Min edge</th><th>Status</th></tr>${crow || '<tr><td colspan="7">No settled learning rows yet. Every prediction on a SportyBet line is collected from now on.</td></tr>'}</table></div>
  <div class="tracker-report-table-wrap" style="margin-top:8px"><table class="tracker-report-table"><tr><th>When</th><th>League</th><th>Mkt</th><th>Edge</th><th>Action</th><th>Why</th></tr>${rows || '<tr><td colspan="6">No changes yet.</td></tr>'}</table></div>`;
}
/* Design: how far the private brain on the server is with its own test (shared/brain-watch.js); it changes no pick */
function brainHtml() {
  let R = []; try { R = window.engineBrain.rows(); } catch (_e) { return ""; }
  return `<div class="tracker-analytics-heading" style="margin-top:12px"><div class="tracker-analytics-title">The brain on the server</div></div><div class="tracker-report-table-wrap"><table class="tracker-report-table" id="afBrainTable">${R.map(([a, b]) => `<tr><td>${escapeHtml(a)}</td><td>${escapeHtml(b)}</td></tr>`).join("")}</table></div>`;
}
/* Design: every finished prediction of the engine, played or not, at the bookmaker's own main line; made on the server every day (tools/own-job.mjs) */
function ownGamesHtml() {
  const O = (afRatings.state.file || {}).own; if (!O) return ""; const pc = (x) => (100 * x).toFixed(1) + "%", tl = (t) => (t && t.n ? `${t.won} of ${t.n} won (${pc(t.share)}, ${t.games} games)` : "none yet"), C = O.now;
  return `<div class="tracker-analytics-heading" style="margin-top:12px" id="afOwnGames"><div class="tracker-analytics-title">The engine's own games at the bookmaker's main line</div><div class="tracker-analytics-subtitle">Played: ${tl(O.play)}. Played and not played together: ${tl(O.all)}.${C && C.n ? ` The formula of today called ${pc(C.called)} and won ${pc(C.won)} of ${C.n}.` : ""} ${O.games < 300 ? `Too few games to believe it yet (${O.games} of 300).` : "Enough games to believe the big numbers."} Profit at the prices really offered: ${(function (m) { return m && m.n ? "100 on each of " + m.n + " played picks with a recorded price (average " + Number(m.odds).toFixed(2) + ") brought back " + Number(m.back).toFixed(1) + (m.se > 0 ? " ±" + Number(m.se).toFixed(1) : "") + (m.games < 300 ? ". Too few games to believe it yet (" + m.games + " of 300)." : ".") : "no played pick with a recorded price yet"; })(O.money)}</div></div>`;
}
