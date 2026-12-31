/* PART of index.html. Inside , piece 6 of 15. */
function seedAvailableGames(dk) {
  var cache = LCACHE[dk];
  if (!cache || !S || !S.games || S.run.forgot) return 0;
  var keep = Object.create(null), seeded = 0;
  Object.keys(cache.lists || {}).forEach(function (lk) {
    if (!AF_LEAGUES[lk]) return;
    (cache.lists[lk] || []).forEach(function (f) {
      if (!f || !afUpcomingFixture(f)) return;
      var key = lk + "|" + String(f.eventId || "");
      if (!f.eventId) return;
      keep[key] = 1;
      var g = S.games[key] || (S.games[key] = {
        key: key, league: lk, leagueLabel: leagueLabel(lk), value: String(f.eventId),
        home: f.home, away: f.away, eventDate: f.start, dayKey: dk,
        status: "pending", at: 0, bo: null, best: null, alts: []
      });
      Object.assign(g, {
        key: key, league: lk, leagueLabel: leagueLabel(lk), value: String(f.eventId),
        sportyBetIds: f.sportyBetIds || [f.eventId],
        bookEventId: f.bookEventId || f.sourceEventId || f.eventId,
        sourceEventId: f.sourceEventId || "", fixtureSource: f.src || "SportyBet",
       
        home: f.home, away: f.away, homeId: f.homeId || "", awayId: f.awayId || "", eventDate: f.start, dayKey: dk,
        espnId: f.espnId || "", homeEspn: f.homeEspn || "", awayEspn: f.awayEspn || "", ns: !!f.ns,
        availableMarkets: f.availableMarkets || afAvail(null),
        marketLines: f.marketLines || null, marketSnapshot: f.marketSnapshot || null, verifiedEvent: f.verifiedEvent || null,
        eligible: f.eligible === true, marketCheckedAt: f.marketCheckedAt || Date.now()
      });
      if (g.best && AF_ACTIVE_MARKETS.indexOf(String(g.best.marketKey || g.best.mk || "").toLowerCase()) < 0) {
        g.best = null; g.alts = []; g.status = "pending"; g.at = 0;
      }
      if (Array.isArray(g.alts)) g.alts = g.alts.filter(function (x) { return x && AF_ACTIVE_MARKETS.indexOf(String(x.marketKey || x.mk || "").toLowerCase()) >= 0; });
      if (["gone", "noline", "error", "nodata"].indexOf(g.status) >= 0) { g.status = "pending"; g.err = ""; g.at = 0; }
      if (g.status === "play" && !g.best) g.status = "pending";
      delete g.prediction;
      seeded++;
    });
  });
  Object.keys(S.games).forEach(function (key) {
    var g = S.games[key];
    if (!g || g.dayKey !== dk || keep[key]) return;
    if (cache.errs && cache.errs[g.league]) return;
    delete S.games[key];
  });
  return seeded;
}
function afLeaguesForDay(dk) {
  var c = LCACHE[dk], res = { leagues: {}, total: 0, failedPages: [], at: c ? c.at : null };
  if (!c) return res;
  Object.keys(c.lists).forEach(function (k) {
    var fixtures = (c.lists[k] || []).filter(function (f) { return afUpcomingFixture(f); }), n = fixtures.length;
    if (!n) return;
    res.total += n;
    if (AF_LEAGUES[k]) res.leagues[k] = n;
  });
  res.failedPages = Object.keys(c.errs);
  return res;
}
/* LOCKED INPUT fetchFixtures: owner order, do not change. */
async function fetchFixtures(lg, dayOffset) {
  const b = watDayBounds(dayOffset), s = b[0], e = b[1], out = new Map(), errs = [];
  try {
    const d = await sportyTT("list?league=" + encodeURIComponent(lg.key), 30000, 20000);
    if (d && (d.error || d.err)) errs.push(lg.name + ": " + String(d.error || d.err).slice(0, 160));
    afSportyListRows(d, lg).forEach((f) => {
      if (f.start < s || f.start >= e || f.start <= Date.now()) return;
      /* a game without a kept line stays: it is asked for before it is shown or predicted */
      if (!f.sportyBetIds.length && !/^sr:match:/i.test(String(f.bookEventId || ""))) return;
      out.set(String(f.eventId), f);
    });
  } catch (er) { errs.push(lg.name + ": " + (er && er.message || er)); }

  return { list: [...out.values()].sort((a, b) => a.start - b.start), errs, retrievalComplete: errs.length === 0, coverageVerified: false, complete: false, completenessReason: "SportyBet list pagination / total-count metadata is not exposed or independently verified by this client. Results are partial-or-unknown, never certified complete." };
}
/* END LOCKED INPUT */
function afSamePlayer(a, b) { return afVerifiedSamePlayer(a, b); }
