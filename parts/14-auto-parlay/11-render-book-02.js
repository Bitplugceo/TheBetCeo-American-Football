/* PART of index.html. Inside , piece 10 of 15. */
function preflightLegs(snapshot) {
  var candidates = [], skipped = [];
  snapshot.forEach(function (g) {
    var b = g && g.best, k = b && b.book, name = legName(g);
    if (!bookComplete(k)) skipped.push(name + " (no complete SportyBet selection)");
    else if (!autoBookOk({ marketKey: b.marketKey, pick: b.pick, side: b.side, book: k })) skipped.push(name + " (not a verified selection of this market)");
    else if (b.missing && b.missing.length) skipped.push(name + " (snapshot missing " + b.missing.join(",") + ")");
    else if (hasStarted(g)) skipped.push(name + " (already started)");
    else candidates.push(g);
  });
  return { candidates: onceEach(candidates, skipped), skipped: skipped };
}
async function poolMap(items, limit, fn) {
  var res = new Array(items.length), next = 0;
  async function worker() { while (next < items.length) { var i = next++; res[i] = await fn(items[i], i); } }
  var ws = []; for (var w = 0; w < Math.min(limit, items.length); w++) ws.push(worker());
  await Promise.all(ws); return res;
}
/* SportyBet's catalogue main row for one market, in the form SlipBook
   reads (LOCKED #52: main line/market only, catalogue IDs exactly as
   listed, odds display only). No catalogue row: nothing to book. */
function afBookRows(fresh, mk) {
  var r = AF_SPORTY_FIRST.mainRow(fresh && fresh.sportyCatalogue, mk);
  return r ? [r] : [];
}
/* a handicap leg stays only while the engine's own margin is on its side of the new line */
function afOwnSide(b, leg) { return function (x) { var own = b.projection == null ? NaN : Number(b.projection); return b.marketKey === "hcp" && isFinite(own) && (b.side === "OVER" ? own - x.best.line : x.best.line - own) <= 0 ? null : leg(x); }; }
async function validateLegs(candidates, skipped) {
  var results = await poolMap(candidates, 8, async function (g) {
    var k = g.best.book, name = legName(g);
    try {
      var fresh = await withTimeout(getLines({ eventId: g.value || k.eventId, home: g.home, away: g.away, start: startMs(g), lk: g.league, espnId: g.espnId || "", homeEspn: g.homeEspn || "", awayEspn: g.awayEspn || "", ns: !!g.ns, fixtureSource: g.fixtureSource }, true), 15000);
      if (fresh === "__timeout__") return { ok: false, reason: name + " (live line check timed out)" };
      if (!fresh || fresh.err) return { ok: false, reason: name + " (" + String(fresh && fresh.err || "live lines unavailable") + ")" };
      var b = g.best, mst = AF_SPORTY_FIRST.marketState(AF_SPORTY_FIRST.catalogue(fresh.sportyMarkets, fresh.catalogueAt, Date.now()), b.marketKey);
      if (!mst.bookable) return { ok: false, reason: name + " (" + mst.why + ")" };
      var rows = afBookRows(fresh, b.marketKey), main = rows[0] || null;
      if (!main) return { ok: false, reason: name + " (SportyBet catalogue has no main line for this market now)" };
      var leg = function (x) { return { ok: true, game: x, fresh: fresh, others: others, book: { eventId: x.best.book.eventId, marketId: x.best.book.marketId, specifier: x.best.book.specifier, outcomeId: x.best.book.outcomeId }, line: Number(x.best.line) }; };
      var others = function () { return root.SlipBook.others(g, rows, afOwnSide(b, leg)); };
      /* exact catalogue main selection: book it as listed, odds shown only */
      var catBook = { eventId: k.eventId, marketId: String(main.id), specifier: String(main.specifier), outcomeId: String(k.outcomeId) };
      var mainLine = afSpecLine(b.marketKey, main.specifier);
      if (afSameBookSelection(k, catBook)) {
        var g2 = Object.assign({}, g, { best: Object.assign({}, b, { book: catBook, displayOdds: AF_SPORTY_FIRST.displayOdds(fresh.sportyCatalogue, b.marketKey, b.side, b.line) }) });
        return leg(g2);
      }
      /* locked half point: an integer catalogue main line keeps the pick's
         .5 line in its favour (exact pick line, same catalogue IDs) */
      if (Number.isInteger(mainLine) && Math.abs(Number(b.line) - afHalfLine(mainLine, b.side)) < 1e-9 && String(k.marketId) === String(main.id)) return leg(g);
      /* a line that has moved goes to SportyBet's catalogue main line of
         now when the pick still stands on it, and is named under the code;
         no alternate line is tried (main line only) */
      if (others().length) return others()[0];
      return { ok: false, reason: name + " (SportyBet main line is " + mainLine + " now and the pick does not stand on it)" };
    } catch (e) { return { ok: false, reason: name + " (live validation failed: " + String(e && e.message || e) + ")" }; }
  });
  var accepted = [];
  results.forEach(function (v) {
    if (!v.ok) skipped.push(v.reason);
    else if (hasStarted(v.game)) skipped.push(legName(v.game) + " (started during live validation)");
    else accepted.push(v);
  });
  return accepted; /* no odds gate: odds are display only, a leg stands on its line and win chance only */
}
