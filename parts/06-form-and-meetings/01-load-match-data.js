/* PART of index.html. */
/* LOCKED INPUT afFetchHistory: owner order, do not change. */
async function afFetchHistory(lg, homeEspn, awayEspn, asOf) {
  if (!lg || !/^\d+$/.test(String(homeEspn || "")) || !/^\d+$/.test(String(awayEspn || "")))
    throw new Error("this SportyBet match is not matched to an ESPN game yet, so the teams' results cannot be read");
  if (asOf != null && !(Number.isFinite(Number(asOf)) && Number(asOf) > 0)) throw new Error("the moment to read history up to is not a real moment");
  const before = afBucket(Math.min(Number(asOf) || Date.now(), Date.now()), AF_HIST_TTL_MS);
  const url = AF_WORKER_URL + "/af/history?league=" + encodeURIComponent(lg.key) + "&home=" + encodeURIComponent(homeEspn) + "&away=" + encodeURIComponent(awayEspn) + "&before=" + before + "&n=" + AF_CONFIG.lastN;
  const j = await fetchJson(url, "ESPN history (AF worker)", AF_HIST_TTL_MS, 20000);
  if (!j || j.ok !== true) throw new Error("history: " + String(j && (j.message || j.error) || "bad response"));
  if (j.numbers && Number(j.numbers.n) > 0) g_afNumbers[lg.key] = Object.assign({}, j.numbers, { league: lg.name, key: lg.key, at: Date.now(), store: j.store || null });
  return j;
}
/* END LOCKED INPUT */
function afTeamGames(rows, opponents, asOf) {
  const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaNv);
  return GamesUsed.recent((Array.isArray(rows) ? rows : []).filter((g) => g && isFiniteVal(g.pf) && isFiniteVal(g.pa)), asOf).slice(0, AF_CONFIG.lastN).map((g) => {
    const opp = ((opponents && opponents[g.opp]) || []).filter((x) => x && String(x.id) !== String(g.id) && isFiniteVal(x.pf) && isFiniteVal(x.pa));
    const enough = opp.length >= AF_CONFIG.minOppGames, h1 = opp.filter((x) => isFiniteVal(x.pf1) && isFiniteVal(x.pa1));
    return { id: String(g.id), t: Number(g.t), home: g.home === true, ns: !!g.ns, opp: String(g.opp || ""), oppName: String(g.oppName || ""), pf: Number(g.pf), pa: Number(g.pa),
      pf1: isFiniteVal(g.pf1) ? Number(g.pf1) : NaNv, pa1: isFiniteVal(g.pa1) ? Number(g.pa1) : NaNv, ot: Number(g.ot) || 0,
      oppPF: enough ? avg(opp.map((x) => x.pf)) : NaNv, oppPA: enough ? avg(opp.map((x) => x.pa)) : NaNv,
      oppPF1: h1.length >= AF_CONFIG.minOppGames ? avg(h1.map((x) => x.pf1)) : NaNv, oppPA1: h1.length >= AF_CONFIG.minOppGames ? avg(h1.map((x) => x.pa1)) : NaNv };
  });
}
function afMeetingRow(r, homeTid) {
  if (!r || !r.h || !r.a) return null;
  const isH = String(r.h.id) === String(homeTid), isA = String(r.a.id) === String(homeTid), q = Array.isArray(r.q) ? r.q : [];
  if (!isH && !isA) return null; /* a meeting of two other teams is never read as this pair's */
  const hs = isH ? Number(r.hs) : Number(r.as), as = isH ? Number(r.as) : Number(r.hs);
  const whole = (v) => Number.isSafeInteger(v) && v >= 0;
  const h1ok = q.length >= 2 && q.slice(0, 2).every((x) => Array.isArray(x) && whole(x[0]) && whole(x[1]));
  const h1h = h1ok ? (isH ? q[0][0] + q[1][0] : q[0][1] + q[1][1]) : NaNv, h1a = h1ok ? (isH ? q[0][1] + q[1][1] : q[0][0] + q[1][0]) : NaNv;
  if (!whole(hs) || !whole(as) || hs + as === 0 || (h1ok && (h1h > hs || h1a > as))) return null;
  return { eventId: String(r.id), t: Number(r.t), day: Math.floor((Number(r.t) + 3600000) / 86400000), home: hs, away: as, h1Home: h1h, h1Away: h1a,
    ft: hs + as, h1: h1h + h1a, tth: hs, tta: as, hcp: hs - as };
}
/* LOCKED INPUT afFetchH2H: owner order, do not change. */
async function afFetchH2H(lg, homeEspn, awayEspn, asOf) {
  if (asOf != null && !(Number.isFinite(Number(asOf)) && Number(asOf) > 0)) throw new Error("the moment to read meetings up to is not a real moment");
  const before = afBucket(Math.min(Number(asOf) || Date.now(), Date.now()), 3600000);
  const url = AF_WORKER_URL + "/af/h2h?league=" + encodeURIComponent(lg.key) + "&home=" + encodeURIComponent(homeEspn) + "&away=" + encodeURIComponent(awayEspn) + "&before=" + before;
  const j = await fetchJson(url, "ESPN H2H (AF worker)", AF_H2H_TTL_MS, 25000);
  if (!j || j.ok !== true) throw new Error("H2H: " + String(j && (j.message || j.error) || "bad response"));
  const rows = (j.meetings || []).map((r) => afMeetingRow(r, homeEspn)).filter(Boolean).sort((a, b) => b.t - a.t).slice(0, AF_CONFIG.h2hMax);
  /* a season the source did not answer for is a gap, not a season without a meeting */
  if (rows.length < AF_CONFIG.h2hMax && (j.errors || []).some((x) => /espn_fetch_failed|espn_summary_unusable|espn_schedule_unusable|espn_http_(?!404\b|410\b)\d{3}/.test(String(x)))) rows.failed = "a season did not load";
  return rows;
}
/* END LOCKED INPUT */
async function afLoadMatchData(lg, f, asOf) {
  /* the ratings file holds the last five games and the meetings too; only a team with fewer than five stored games is asked for on its own */
  await Promise.all([afRatings.ready().catch(() => null), window.engineAbsences ? engineAbsences.ready(3000) : null]);
  const own = afRatings.games(f);
  if (own) { if (own.numbers) g_afNumbers[lg.key] = Object.assign({}, own.numbers, { league: lg.name, key: lg.key, at: Date.now(), store: null }); return { gH: GamesUsed.recent(own.gH, f.start || asOf).slice(0, AF_CONFIG.lastN), gA: GamesUsed.recent(own.gA, f.start || asOf).slice(0, AF_CONFIG.lastN), h2h: own.h2h.slice(0, AF_CONFIG.h2hMax), h2hErr: "", numbers: leagueStats(lg), store: null, asOf: Number(asOf) || Date.now() }; }
  let h2hErr = "";
  const [hist, h2h] = await Promise.all([afFetchHistory(lg, f.homeEspn, f.awayEspn, asOf), afFetchH2H(lg, f.homeEspn, f.awayEspn, asOf).catch((e) => { h2hErr = String(e && e.message || e); return Object.assign([], { failed: h2hErr }); })]);
  const gH = afTeamGames(hist.home, hist.opponents, f.start || asOf), gA = afTeamGames(hist.away, hist.opponents, f.start || asOf);
  return { gH, gA, h2h, h2hErr, numbers: leagueStats(lg), store: hist.store || null, asOf: Number(asOf) || Date.now() };
}
