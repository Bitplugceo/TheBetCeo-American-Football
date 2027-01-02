/* PART of index.html. */
/* LOCKED NOTE #50: chosen by the owner, see LOCKED-NOTES.md.
   Main line only, SportyBet market only (owner, 1 Jan 2027, LOCKED #51). */
/* Owner decisions 2 Jan 2027 (LOCKED #52): prediction lines are Bangbet's
   main lines; Diana books on SportyBet directly. SportyBet's cached
   catalogue is a market-level catalogue check before predicting (a market not
   listed, or a stale/absent catalogue, is NO PLAY for that market only),
   and its main line row per listed market (catalogue IDs + specifier) is
   what a booking leg must match, or move to when the pick still stands.
   Odds are display only: shown beside the line/pick, never in a decision,
   gate or ranking. Minimal SportyBet calls: cached snapshot catalogue. */
const AF_SPORTY_FIRST = (() => {
  const MAX_AGE_MS = 90 * 60000;
  /* marketIds: SportyBet market numbers listed for the game, or null when no
     catalogue was seen at all. at: when the catalogue was read. */
  function catalogue(marketIds, at, now) {
    const seen = Array.isArray(marketIds), mks = new Set();
    if (seen) marketIds.forEach((id) => { const mk = AF_MARKET_OF_ID[Number(id)]; if (mk) mks.add(mk); });
    const age = Number(now) - Number(at);
    const stale = seen && (!(Number(at) > 0) || !(age >= -60000 && age <= MAX_AGE_MS));
    return { known: seen && !stale, seen, stale, markets: mks, at: Number(at) || null,
      offersMarket: (mk) => mks.has(String(mk)) };
  }
  function marketState(cat, mk) {
    if (!cat || !cat.seen) return { bookable: false, why: "SportyBet catalogue absent/not verified for this game" };
    if (cat.stale || !cat.known) return { bookable: false, why: "SportyBet catalogue is stale (over 90 minutes old)" };
    if (!cat.offersMarket(mk)) return { bookable: false, why: "this market is not listed on SportyBet" };
    return { bookable: true, why: "" };
  }
  function filterRows(rows, cat) {
    (rows || []).forEach((row) => {
      if (!row || !row.marketKey) return;
      const st = marketState(cat, row.marketKey);
      row.bookable = st.bookable;
      row.bookableLabel = st.bookable ? "Market listed on SportyBet" : "Not listed on SportyBet";
      if (!st.bookable && row.pick && row.pick !== "NO PLAY") {
        row.blockedPick = row.pick; row.pick = "NO PLAY"; row.grade = "NaN"; row.book = null;
        row.reason = "No pick: " + st.why + ". NO PLAY for this market only. " + String(row.reason || "");
      } else if (!st.bookable) row.reason = String(row.reason || "") + " " + st.why + ".";
    });
    return rows;
  }
  /* Percentage edge thresholds (owner, 1 Jan 2027), adapted from the audited
     point thresholds so the bar is about the same at a usual line:
       NFL  ft 0.9pt@44=2.0%  h1 0.6@22=2.7%  team 0.6@22=2.7%  hcp 0.8/44=1.8%
       FBS  ft 1.0pt@55=1.8%  h1 0.7@27=2.6%  team 0.65@27.5=2.4% hcp 1.0/55=1.8%
     Totals are a percentage of the line; the spread is a percentage of the
     league total base (a spread near zero would make % of line meaningless).
     The learner still scales these in proportion (effectiveEdge/base). */
  const NEED_PCT = { nfl: { ft: 2.0, h1: 2.7, tth: 2.7, tta: 2.7, hcp: 1.8 },
                     ncaaf: { ft: 1.8, h1: 2.6, tth: 2.4, tta: 2.4, hcp: 1.8 } };
  const BASE_TOTAL = { nfl: 44, ncaaf: 55 };
  const needPct = (leagueKey, mk) => (NEED_PCT[leagueKey] || NEED_PCT.nfl)[mk] || 2.0;
  const baseTotal = (leagueKey, avgTotal) => Number(avgTotal) > 0 ? Number(avgTotal) : (BASE_TOTAL[leagueKey] || 44);
  /* denominator the percentage is of, in points */
  const edgeBasePts = (mk, line, leagueKey, avgTotal) => mk === "hcp" ? baseTotal(leagueKey, avgTotal) : Math.abs(Number(line));
  const edgePct = (mk, edgePts, line, base) => {
    const d = mk === "hcp" ? Number(base) : Math.abs(Number(line));
    return d > 0 && Number.isFinite(Number(edgePts)) ? 100 * Math.abs(Number(edgePts)) / d : NaN;
  };
  /* Rate-limit guard for SportyBet reads: cache first, daily budget, spacing,
     refusal backoff. The worker gate is the hard server-side enforcement;
     the catalogue normally arrives inside the cached list, no extra call. */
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
  /* the catalogue main row of one market, or null. rows: ev.sportyCatalogue */
  function mainRow(rows, mk) {
    const id = AF_MARKETS[mk] && String(AF_MARKETS[mk].id);
    return (Array.isArray(rows) ? rows : []).find((r) => r && String(r.id) === id) || null;
  }
  /* display-only odds of the picked side on the catalogue main line, when
     that main line is exactly the pick's line; else null (never guessed) */
  function displayOdds(rows, mk, side, line) {
    const r = mainRow(rows, mk); if (!r) return null;
    const specLine = typeof afSpecLine === "function" ? afSpecLine(mk, r.specifier) : NaN;
    if (!Number.isFinite(specLine) || Math.abs(specLine - Number(line)) > 1e-9) return null;
    const want = mk === "hcp" ? (side === "OVER" ? "1714" : "1715") : (side === "OVER" ? "12" : "13");
    const o = (r.outcomes || []).find((x) => String(x.id) === want), n = Number(o && o.odds);
    return n > 1 && n < 1000 ? n : null;
  }
  return { catalogue, marketState, filterRows, guard, mainRow, displayOdds, MAX_AGE_MS, NEED_PCT, needPct, baseTotal, edgeBasePts, edgePct };
})();
