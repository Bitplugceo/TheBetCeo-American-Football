/* PART of index.html. */
/* Batch 1 correctness (owner approved 31 Dec 2026): NFL + NCAA FBS only,
   winner never played, exact quarter lines push-counted, absolute line
   bounds, verified disagreement, SportyBet market not listed/stale/
   absent = NO PLAY that market. No odds/price in decisions (1 Jan 2027). */
const AFBatch1 = (() => {
  const BOUNDS = { ft:[20,95], h1:[8,50], tth:[3,60], tta:[3,60], hcp:[-45,45] };
  const PLAYABLE = ["ft","h1","tth","tta","hcp"];
  const scope = (lg) => {
    const name = String((lg && lg.name) || ""), key = String((lg && lg.key) || "");
    if (/exhibition|simulated|virtual|srl|madden|esport|junior|youth/i.test(name)) return { ok:false, why:"exhibition/simulated/junior games are not played" };
    if (key === "nfl" || /\bNFL\b/.test(name)) return { ok:true, league:"nfl" };
    if (key === "ncaaf" || /NCAA/.test(name)) return { ok:true, league:"ncaaf" };
    return { ok:false, why:"league is not NFL or NCAA FBS (unknown/other leagues are NO PLAY)" };
  };
  const playableMarket = (mk) => PLAYABLE.includes(String(mk));
  const isQuarter = (line) => { const f = Math.abs(Number(line) % 1); return Math.abs(f-0.25)<1e-9 || Math.abs(f-0.75)<1e-9; };
  const quarterPush = (line, integerPush) => isQuarter(line) ? 0.5 * (Number(integerPush)||0) : (Number.isInteger(Number(line)) ? (Number(integerPush)||0) : 0);
  const lineSane = (mk,line) => { const b=BOUNDS[mk]; return !!b && Number.isFinite(Number(line)) && Number(line)>=b[0] && Number(line)<=b[1]; };
  function verifiedGate(o) {
    const line=Number(o&&o.line), others=(o&&o.others||[]).map(Number).filter(Number.isFinite);
    if (!others.length) return { ok:true, widen:0, why:"earned alone" };
    const d = others.map(x=>Math.abs(x-line));
    if (d.some(x=>x<=1)) return { ok:true, widen:0, why:"confirmed within 1 point" };
    if (d.every(x=>x>2)) return { ok:false, widen:0.1, why:"every other book is over 2 points away: verified disagreement" };
    return { ok:true, widen:0.05, why:"other books 1-2 points away: interval widened (placeholder 0.05)" };
  }
  function apply(rows, o, now) {
    o=o||{}; now=Number(now)||Date.now();
    const sc = scope(o.lg);
    (rows||[]).forEach(r=>{
      if (!r) return;
      r.settlementBasis = r.settlementBasis || "regulation+OT final score; void is not push";
      const kill=(why)=>{ if(r.pick&&r.pick!=="NO PLAY"){ r.blockedPick=r.pick; r.pick="NO PLAY"; r.grade="NaN"; r.book=null; r.reason="No pick: "+why+". "+(r.reason||""); } };
      if (!sc.ok) kill(sc.why);
      else if (!playableMarket(r.marketKey)) kill("winner/other markets are never played");
      else if (!lineSane(r.marketKey,r.line)) kill("line outside sane bounds for this market");
      else if (r.bookable !== true) kill("this market is not listed on SportyBet (or the catalogue is stale/absent)");
    });
    return rows;
  }
  return { scope, playableMarket, isQuarter, quarterPush, lineSane, verifiedGate, apply, BOUNDS };
})();
