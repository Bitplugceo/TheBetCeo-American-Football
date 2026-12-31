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
function afMatchIdentity(providerHome, providerAway, fixtureHome, fixtureAway) {
  const ph = normName(providerHome), pa = normName(providerAway);
  const hh = afSamePlayer(providerHome, fixtureHome), ha = afSamePlayer(providerHome, fixtureAway), ah = afSamePlayer(providerAway, fixtureHome), aa = afSamePlayer(providerAway, fixtureAway);
  const knownNamesMatch = (!ph || hh || ha) && (!pa || ah || aa);
  const pairMatches = !ph || !pa || (hh && aa) || (ha && ah);
  return { ok: knownNamesMatch && pairMatches, orientationVerified: !!(ph && pa && hh && aa) };
}
/* LOCKED INPUT getLines: owner order, do not change. */
async function getLines(f, fresh, verifiedEvent) {
  const reusable = verifiedEvent && verifiedEvent.ev && verifiedEvent.bookEventId &&
    Number.isFinite(Number(verifiedEvent.checkedAt)) && Date.now() - Number(verifiedEvent.checkedAt) >= 0 &&
    Date.now() - Number(verifiedEvent.checkedAt) <= AP_MARKET_TTL;
  const result = reusable ? verifiedEvent : await afFetchVerifiedPrematchEvent(f, !!fresh);
  if (!result.ev) return { err: result.err || "SportyBet event verification failed", started: !!result.started, transient: !!result.transient, stage: "sportybet-event-verification" };
  const ev = result.ev, eventRef = result.bookEventId, markets = Array.isArray(ev.markets) ? ev.markets : [];
  const ids = AF_ACTIVE_MARKETS.map((mk) => Number(AF_MARKETS[mk].id));
  const _wanted = markets.filter((m) => ids.includes(Number(m.id))), _open = _wanted.filter((m) => String(m.status == null ? 0 : m.status) === "0");
  const lines = Object.assign(afLinesFromMarkets(markets, eventRef, ev), { ownIds: _wanted.filter((m) => m.sporty === true).map((m) => String(m.id)) /* SportyBet's own list shows this line too */, marketsPresent: _wanted.length, marketsOpen: _open.length,
    openIds: _open.map((m) => Number(m.id) + (String(m.specifier || "") ? "[" + String(m.specifier).slice(0, 40) + "]" : "")).slice(0, 6).join(", "), lookupId: result.id, bookEventId: eventRef });
  const parseIssues = afExpectedOpenTotalMarketIssues(markets, lines);
  if (parseIssues.length && !AF_ACTIVE_MARKETS.some((mk) => lines[mk])) return { err: "SportyBet has open market(s) that could not be parsed exactly: " + parseIssues.join(", ") + ". Retry; no selection was generated from incomplete market data.", transient: true, stage: "sportybet-market-parse" };
  if (parseIssues.length) lines.marketWarning = "Open market not used because it had no exact pair: " + parseIssues.join(", ");
  return lines;
}
/* END LOCKED INPUT */
function histFor(lg, asOf, f) {
  return afLoadMatchData(lg, f, asOf);
}
function guard(lg, f) {
  const day = watDayKey(f.start), nA = normName(f.home), nB = normName(f.away), pair = [nA, nB].sort().join("|"), out = {};
  AF_ACTIVE_MARKETS.forEach((mk) => {
    const sameDayPicks = g_tracker.picks.filter((p) => !p.lean && p.resultStatus !== "void" && p.marketKey === mk && (p.leagueKey || leagueKeyOf(p.league)) === lg.key && watDayKey(p.eventDate || p.createdAt) === day && p.eventId !== f.eventId);
    const names = (p) => [normName(p.homeTeam), normName(p.awayTeam)];
    const pairN = sameDayPicks.filter((p) => names(p).slice().sort().join("|") === pair).length, plA = sameDayPicks.filter((p) => names(p).includes(nA)).length, plB = sameDayPicks.filter((p) => names(p).includes(nB)).length;
    if (pairN >= AF_CONFIG.maxPairPicksPerDay) out[mk] = "Correlation guard: " + pairN + " pick(s) already on this pairing on this day.";
    else if (Math.max(plA, plB) >= AF_CONFIG.maxPlayerPicksPerDay) out[mk] = "Correlation guard: " + Math.max(plA, plB) + " picks on this day already involve one of these teams.";
  });
  return out;
}
function trackIt(r, f, lg, plays) {
  if (Number(f.start) <= Date.now()) return; /* the game started while its line was looked at */
  const r1 = (v) => isFiniteVal(v) ? Math.round(Number(v) * 1000) / 1000 : NaNv;
  /* Design: what is tracked reaches down to the chosen lowest grade; A and B always are */
  plays = plays.filter((p) => gradeRank(p.grade) >= Math.min(gradeRank("B"), gradeRank(S.cfg.minGrade || "C"))); if (!plays.length) return;
  plays.forEach((p) => {
    const sig = f.eventId + "|" + p.mk, ex = g_tracker.picks.find((x) => x.signature === sig);
    const fields = { line: p.line, paid: p.paid || undefined, priceReceipt: p.priceReceipt || PriceReceipt.missing(p, "NO_PRICE_PASS_RECEIPT"), reach: p.reach || undefined, dq: p.dq || undefined, side: p.side, pick: p.pick, grade: p.grade, noHistory: p.noHistory === true, mv: AF_MODEL_VERSION, modelVersion: AF_MODEL_VERSION, proj: isFiniteVal(p.proj) ? Math.round(p.proj * 10) / 10 : NaNv, edge: isFiniteVal(p.edge) ? Math.round(p.edge * 100) / 100 : NaNv, prob: r1(p.pSide), probAdj: r1(p.pAdj), pPush: r1(p.pPush || 0) };
    if (isFiniteVal(p.midLine)) Object.assign(fields, { midLine: Number(p.midLine), midPick: p.midPick || null, bufferSteps: p.bufferSteps || null });
    if (ex || afOnePick.firstPick([f.eventId, f.bookEventId, f.sourceEventId], p.mk)) return; /* one pick: it follows the line by itself */
    g_tracker.picks.unshift(Object.assign({ signature: sig, rule: engineRule.tag(), eventId: f.eventId, leagueKey: lg.key, league: lg.name, homeTeam: f.home, awayTeam: f.away, pairKey: [normName(f.home), normName(f.away)].sort().join("|"), eventDate: f.start, createdAt: Date.now(), marketKey: p.mk, market: AF_MARKETS[p.mk].label, lk: lg.key, espnId: String(f.espnId || ""), hid: String(f.homeEspn || ""), sourceEventId: String(f.sourceEventId || ""), bookEventId: String(f.bookEventId || ""), sportyBetIds: Array.isArray(f.sportyBetIds) ? f.sportyBetIds.slice(0, 6) : [], resultStatus: "pending", actual: NaNv, build: AF_BUILD }, window.AF_SHADOW ? { src: "shadow", autoPick: true } : {}, fields));
  });
  trackerSave(); renderTracker(); syncPicksToWorker(); r.tracked = true;
}
function afH2HRequiredHits(n) { return engineRule.need(n); }
function afH2HLatest(h2) {
  const seen = new Set(), rows = [];
  (Array.isArray(h2) ? h2 : []).forEach((x) => {
    if (!x || x.eventId == null || !String(x.eventId).trim()) return;
    const id = String(x.eventId), t = Number(x.t);
    if (seen.has(id) || !Number.isFinite(t) || t <= 0) return;
    seen.add(id); rows.push(x);
  });
  rows.sort((a,b) => Number(b.t)-Number(a.t));
  return rows.slice(0, AF_CONFIG.h2hMax);
}
