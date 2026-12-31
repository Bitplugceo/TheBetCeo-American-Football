/* PART of index.html. */
/* LOCKED NOTE #48: chosen by the owner, see LOCKED-NOTES.md. */
/* SportyBet-first (owner order 31 Dec 2026): she only plays on SportyBet, so the
   engine predicts only games/markets/lines SportyBet listed. The catalogue is seen
   FIRST from the existing snapshot/joined read (no new scraping, minimal calls):
   a joined market with sporty===true is a SportyBet-listed line whose price another
   book may fill; book==="sportybet" is SportyBet's own. Bangbet/Superbet only
   complete a line or confirm a price inside that universe, never introduce a
   market/line. Not listed = NO PLAY. A catalogue older than 90 minutes (stale,
   e.g. SportyBet rate-limiting) is unusable: NO PLAY, never a guessed listing. */
const AF_SPORTY_FIRST = (() => {
  const MAX_AGE_MS = 90 * 60000;
  const key = (mk, line) => String(mk) + "|" + (line === null || line === undefined ? "" : Number(line));
  function catalogue(markets, at, now) {
    const keys = new Set(), mks = new Set();
    let seen = false;
    (Array.isArray(markets) ? markets : []).forEach((m) => {
      if (!m || !AF_MARKET_OF_ID[Number(m.id)]) return;
      if (m.book === undefined && m.sporty === undefined) return; /* unlabelled raw market: says nothing */
      seen = true;
      if (m.sporty === true || m.book === "sportybet") {
        const mk = AF_MARKET_OF_ID[Number(m.id)], line = afSpecLine(mk, m.specifier);
        if (Number.isFinite(line)) { keys.add(key(mk, line)); mks.add(mk); }
      }
    });
    const age = Number(now) - Number(at);
    const stale = !(Number(at) > 0) || !(age >= -60000 && age <= MAX_AGE_MS);
    return { known: seen && !stale, seen, stale: seen && stale, keys, markets: mks, at: Number(at) || null,
      offered: (mk, line) => keys.has(key(mk, line)),
      offersMarket: (mk) => mks.has(String(mk)) };
  }
  const fillAllowed = (cat, mk, line) => !!(cat && cat.known && cat.offered(mk, line));
  /* leg-level offer as pickMainLine recorded it: true listed, false joined from
     another book only / invented half line / typed line, undefined unlabelled */
  function legState(leg, odds, now) {
    const at = Number(odds && (odds.snapshotAt || odds.fetchedAt)) || 0;
    if (leg && leg.sporty === false) return { bookable: false, why: "not offered on SportyBet" };
    if (leg && leg.sporty === true) {
      if (at > 0 && Number(now) - at > MAX_AGE_MS) return { bookable: false, why: "SportyBet catalogue is stale (over 90 minutes old)" };
      return { bookable: true, why: "" };
    }
    return { bookable: false, why: "SportyBet offer not verified" }; /* locked #48: unverified = NO PLAY */
  }
  function filterRows(rows, cat) {
    (rows || []).forEach((row) => {
      if (!row || !row.marketKey) return;
      if (!cat || !cat.known) {
        row.bookable = false; row.bookableLabel = "Not offered on SportyBet";
        if (row.pick && row.pick !== "NO PLAY") {
          row.pick = "NO PLAY"; row.grade = "NaN"; row.paid = null; row.book = null;
          row.reason = String(row.reason || "") + " No pick: the SportyBet catalogue is " + (cat && cat.stale ? "stale (over 90 minutes old)" : "not verified") + ", and she only plays SportyBet-listed games. Other bookmakers only complete SportyBet lines.";
        }
        return;
      }
      const okLine = cat.offered(row.marketKey, row.line);
      row.bookable = okLine;
      row.bookableLabel = okLine ? "Bookable on SportyBet" : "Not offered on SportyBet";
      if (!okLine && row.pick && row.pick !== "NO PLAY") {
        row.pick = "NO PLAY"; row.grade = "NaN"; row.paid = null; row.book = null;
        row.reason = String(row.reason || "") + " No pick: this market/line is not offered on SportyBet, and she only plays there. Other bookmakers only complete SportyBet lines.";
      } else if (!okLine) row.reason = String(row.reason || "") + " Not offered on SportyBet.";
    });
    return rows;
  }
  /* Rate-limit guard for SportyBet reads: cache first, daily budget, spacing, and
     refusal backoff that stops calling until the window passes (degrade to cache,
     then NO PLAY when the cache is stale). Numbers are design budgets, not
     promised SportyBet limits (terms unverified). The worker gate remains the
     hard server-side enforcement. */
  function guard(opts) {
    const o = Object.assign({ dailyCap: 150, spacingMs: 60000, ttlMs: 240000, backoffMs: 900000 }, opts || {});
    let calls = [], lastCall = -Infinity, backoffUntil = 0, refusals = 0;
    const day = (t) => new Date(t).toISOString().slice(0, 10);
    return {
      shouldCall(now, cacheAt) {
        if (cacheAt && now - cacheAt < o.ttlMs) return { call: false, why: "cache" };
        if (now < backoffUntil) return { call: false, why: "backoff", retryAt: backoffUntil };
        if (calls.filter((t) => day(t) === day(now)).length >= o.dailyCap) return { call: false, why: "budget" };
        if (now - lastCall < o.spacingMs) return { call: false, why: "spacing", retryAt: lastCall + o.spacingMs };
        return { call: true, why: "stale" };
      },
      recordCall(now) { calls.push(now); lastCall = now; },
      recordRefusal(now) { refusals++; backoffUntil = now + Math.min(3600000, o.backoffMs * Math.pow(2, refusals - 1)); },
      recordOk() { refusals = 0; backoffUntil = 0; },
      state: () => ({ calls: calls.length, backoffUntil, refusals }) };
  }
  return { catalogue, fillAllowed, legState, filterRows, guard, MAX_AGE_MS };
})();
