/* PART of index.html. Inside , piece 5 of 15. */
function leagueCacheFresh(dk) { var c = LCACHE[dk]; return !!(c && Date.now() - c.at < LTTL); }
function autoMarketCacheKey(f) {
  var ids = (Array.isArray(f && f.sportyBetIds) ? f.sportyBetIds : []).concat([f && f.eventId, f && f.bookEventId, f && f.sourceEventId]);
  return ids.map(function (x) { return String(x == null ? "" : x).trim(); }).filter(Boolean).join("|") || String(f && f.home || "") + "|" + String(f && f.away || "");
}
function autoFixtureFromGame(g) {
  return { eventId: g.value, sportyBetIds: g.sportyBetIds || [g.value], bookEventId: g.bookEventId || g.sourceEventId || g.value,
    sourceEventId: g.sourceEventId || "", home: g.home, away: g.away, homeId: g.homeId || g.homeTeamId || "", awayId: g.awayId || g.awayTeamId || "",
    start: startMs(g), lk: g.league, espnId: g.espnId || "", homeEspn: g.homeEspn || "", awayEspn: g.awayEspn || "", ns: !!g.ns, fixtureSource: g.fixtureSource || "",
    verifiedEvent: g.verifiedEvent || null, marketSnapshot: g.marketSnapshot || null, marketCheckedAt: g.marketCheckedAt || 0, eligible: g.eligible === true };
}
function startAutoMarketPreflight(g) {
  var f = autoFixtureFromGame(g), key = autoMarketCacheKey(f), existing = AP_PREFETCH_MAP[key];
  if (existing && Date.now() - existing.at <= AP_PREFETCH_MAX_AGE) return existing.promise;
  Object.keys(AP_PREFETCH_MAP).forEach(function (k) { if (Date.now() - Number(AP_PREFETCH_MAP[k].at || 0) > AP_PREFETCH_MAX_AGE) delete AP_PREFETCH_MAP[k]; });
  var held = Object.keys(AP_PREFETCH_MAP).sort(function (a, b) { return Number(AP_PREFETCH_MAP[a].at || 0) - Number(AP_PREFETCH_MAP[b].at || 0); });
  while (held.length >= 300) delete AP_PREFETCH_MAP[held.shift()];
  var promise = autoTotalMarketStatus(f, false).catch(function (e) {
    var msg = String(e && e.message || e || "SportyBet preflight failed");
    return { eligible: false, availableMarkets: afAvail(null), error: msg,
      transient: /timeout|network|HTTP (408|429|5\d\d)/i.test(msg), stage: "sportybet-preflight" };
  });
  AP_PREFETCH_MAP[key] = { at: Date.now(), promise: promise };
  return promise;
}
function takeAutoMarketPreflight(g) {
  var key = autoMarketCacheKey(autoFixtureFromGame(g)), entry = AP_PREFETCH_MAP[key];
  if (!entry) return null;
  delete AP_PREFETCH_MAP[key];
  return Date.now() - entry.at <= AP_PREFETCH_MAX_AGE ? entry.promise : null;
}
function prefetchAutoMarketsAhead(dk, current) {
  if (!ctx.want || !AP_PREFETCH_AHEAD) return;
  var queue = pendingFor(dk), started = 0;
  for (var i = 0; i < queue.length && started < AP_PREFETCH_AHEAD; i++) {
    var g = queue[i];
    if (!g || g === current || g.key === current.key || g.status !== "pending" || hasStarted(g)) continue;
    var key = autoMarketCacheKey(autoFixtureFromGame(g));
    if (AP_PREFETCH_MAP[key]) continue;
    started++;
    startAutoMarketPreflight(g);
  }
}
async function autoTotalMarketStatus(f, fresh) {
  var key = autoMarketCacheKey(f), cached = AP_MARKET_CACHE[key], _order = (window.__afMarketOrder = (Number(window.__afMarketOrder) || 0) + 1);
  var listed = f && Array.isArray(f.markets) && f.markets.length ? afVerifiedEventFromFixtureSnapshot(f) : null;
  if (!afListYoung(listed) && !fresh && cached && Date.now() - cached.at >= 0 && Date.now() - cached.at < AP_MARKET_TTL) return cached.value;
  /* lines of the list that were read more than ten minutes ago count only when nobody answers now */
  var kept = listed || (f && f.verifiedEvent && f.verifiedEvent.ev ? f.verifiedEvent : null), checked = !fresh && afListYoung(kept) ? kept : await afFetchVerifiedPrematchEvent(f, !!fresh);
  if (kept && kept !== checked && !(checked && (checked.rejected || checked.ev && Array.isArray(checked.ev.markets) && checked.ev.markets.length))) checked = kept;
  if (!checked || !checked.ev) {
    var fail = { eligible: false, availableMarkets: afAvail(null), error: String(checked && checked.err || "SportyBet market verification failed"), transient: !!(checked && checked.transient), stage: "sportybet-preflight" };
    if (!fail.transient && !(AP_MARKET_CACHE[key] && Number(AP_MARKET_CACHE[key].order) > _order)) { AP_MARKET_CACHE[key] = { at: Date.now(), value: fail, order: _order }; pruneAutoMarketCache(); }
    return fail;
  }
  var markets = Array.isArray(checked.ev.markets) ? checked.ev.markets : [];
  var L5 = afLinesFromMarkets(markets, checked.bookEventId, checked.ev);
  var checkedAt = Date.now();
  var verifiedEvent = Object.assign({}, checked, { checkedAt: checkedAt });
  var books = {}, ladders = {}, snap = {};
  AF_ACTIVE_MARKETS.forEach(function (mk) {
    var x = L5[mk];
    books[mk] = x ? { OVER: x.overBook || null, UNDER: x.underBook || null, paid: [x.overPaid || null, x.underPaid || null], from: x.from } : null;
    ladders[mk] = x && Array.isArray(x.ladder) ? x.ladder : null;
    snap[AUTO_MARKET_ID[mk]] = x ? { found: true, active: true, line: x.line, specifier: x.overBook.specifier, overId: x.overBook.outcomeId, underId: x.underBook.outcomeId, selectionsVerified: true } : null;
  });
  var value = {
    eligible: AF_ACTIVE_MARKETS.some(function (mk) { return !!L5[mk]; }),
    availableMarkets: afAvail(L5),
    marketLines: afMarketLines(L5),
    bookEventId: String(checked.bookEventId || ""),
    books: books, ladders: ladders,
    checkedAt: checkedAt,
    verifiedEvent: verifiedEvent,
    marketSnapshot: snap,
    error: "", transient: false
  };
  if (!(AP_MARKET_CACHE[key] && Number(AP_MARKET_CACHE[key].order) > _order)) { AP_MARKET_CACHE[key] = { at: checkedAt, value: value, order: _order }; pruneAutoMarketCache(); }
  return value;
}
async function filterTotalMarketFixtures(fixtures, fresh) {
  var input = (Array.isArray(fixtures) ? fixtures : []).filter(function (f) { return afUpcomingFixture(f); });
  var out = [], errors = 0, i = 0;
  async function lane() {
    while (i < input.length) {
      var f = input[i++];
      try {
        var state = await autoTotalMarketStatus(f, !!fresh);
        if (state.eligible) out.push(Object.assign({}, f, { availableMarkets: state.availableMarkets, marketLines: state.marketLines,
          marketCheckedAt: state.checkedAt || Date.now(), verifiedEvent: state.verifiedEvent || null, marketSnapshot: state.marketSnapshot || f.marketSnapshot || null, eligible: true }));
        else if (state.error) errors++;
      } catch (_e) { errors++; }
    }
  }
  await Promise.all([lane(), lane(), lane(), lane(), lane(), lane()]);
  out.sort(function (a, b) { return Number(a.start) - Number(b.start); });
  return { list: out, errors: errors, checked: input.length };
}
async function scanDay(dk, force, onProgress) {
  if (!force && leagueCacheFresh(dk)) return LCACHE[dk];
  var _order = (window.__afScanOrder = (Number(window.__afScanOrder) || 0) + 1);
  var off = keyToOffset(dk); if (!isFinite(off) || off < 0) throw new Error("That day has already passed");
  var lgs = Object.values(AF_LEAGUES), lists = {}, errs = {}, done = 0, i = 0;
  async function lane() {
    while (i < lgs.length) {
      var lg = lgs[i++];
      try { var z = await fetchFixtures(lg, off); lists[lg.key] = z.list; if (z.errs && z.errs.length) errs[lg.key] = String(z.errs.join("; ")).slice(0, 100); }
      catch (e) { lists[lg.key] = []; errs[lg.key] = String(e && e.message || e).slice(0, 100); }
      done++; if (onProgress) { try { onProgress(done, lgs.length); } catch (_e) {} }
    }
  }
  await Promise.all([lane(), lane(), lane(), lane(), lane(), lane()]);
  var bad = Object.keys(errs).length;
  if (lgs.length && bad >= lgs.length) throw new Error(errs[Object.keys(errs)[0]] || "fixture sources unreachable");

  var marketJobs = [];
  Object.keys(lists).forEach(function (lk) {
    (lists[lk] || []).forEach(function (f) { marketJobs.push({ league: lk, fixture: f }); });
  });
  var marketDone = 0, marketIndex = 0, filtered = {};
  async function marketLane() {
    while (marketIndex < marketJobs.length) {
      var job = marketJobs[marketIndex++];
      try {
        var state = await autoTotalMarketStatus(job.fixture, !!force);
        if (state.eligible) {
          (filtered[job.league] || (filtered[job.league] = [])).push(Object.assign({}, job.fixture, { availableMarkets: state.availableMarkets, marketLines: state.marketLines,
            marketCheckedAt: state.checkedAt || Date.now(), verifiedEvent: state.verifiedEvent || null, marketSnapshot: state.marketSnapshot || job.fixture.marketSnapshot || null, eligible: true }));
        } else if (state.error) {
          errs[job.league] = (errs[job.league] ? errs[job.league] + "; " : "") + "some market checks unavailable";
        }
      } catch (_e) {
        errs[job.league] = (errs[job.league] ? errs[job.league] + "; " : "") + "some market checks unavailable";
      }
      marketDone++;
      if (onProgress && marketJobs.length) { try { onProgress(lgs.length + marketDone, lgs.length + marketJobs.length); } catch (_e) {} }
    }
  }
  await Promise.all([marketLane(), marketLane(), marketLane(), marketLane(), marketLane(), marketLane()]);
  Object.keys(lists).forEach(function (lk) { lists[lk] = (filtered[lk] || []).sort(function (a, b) { return Number(a.start) - Number(b.start); }); });
  if (LCACHE[dk] && Number(LCACHE[dk].order) > _order) return LCACHE[dk]; /* a slower older scan never overwrites the fresh one */
  LCACHE[dk] = { at: Date.now(), order: _order, lists: lists, errs: errs, checkedFixtures: marketJobs.length, complete: false, coverageVerified: false, completenessReason: "Provider pagination and full-league fixture coverage are not independently verified." };
  try {
    var available = {};
    Object.keys(lists).forEach(function (lk) { if (lists[lk].length) available[lk] = lists[lk].length; });
    if (S && S.run) S.run.available[dk] = available;
  } catch (_e) {}
  return LCACHE[dk];
}
