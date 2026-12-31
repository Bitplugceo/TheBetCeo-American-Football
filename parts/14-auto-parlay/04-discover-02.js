/* PART of index.html. Inside , piece 3 of 15. */
function afSavedAtOf(g) { var m = afSavedMap(), at = 0; [g.value, g.bookEventId, g.sourceEventId].forEach(function (i) { var b = String(i || "").replace(/^sr:match:/i, ""); if (b) AF_ACTIVE_MARKETS.forEach(function (mk) { ["sr:match:" + b, b].forEach(function (k) { var x = m[k + "|" + mk]; if (x && Number(x.at) > at) at = Number(x.at); }); }); }); return at; }
/* Design: Auto Parlay fills from picks that were already predicted; it never predicts them again. */
function afTrackedResult(g, ms) {
  if (!ms || !ms.eligible || !ms.books || !g) return null;
  var ids = [g.value, g.eventId, g.bookEventId, g.sourceEventId].map(function (v) { return String(v == null ? "" : v).replace(/^sr:match:/i, "").trim(); }).filter(Boolean);
  var byMk = {};
  (g_tracker && Array.isArray(g_tracker.picks) ? g_tracker.picks : []).forEach(function (p) {
    if (!p || p.lean || String(p.resultStatus || "pending").toLowerCase() !== "pending") return;
    if (engineRule.hard() && (p.rule ? p.rule !== engineRule.tag() : p.autoPick === true || p.src === "shadow")) return; /* made in Normal, or by the background run before this rule */
    var pid = [p.eventId, p.bookEventId, p.sourceEventId].map(function (v) { return String(v == null ? "" : v).replace(/^sr:match:/i, "").trim(); });
    if (!pid.some(function (x) { return x && ids.indexOf(x) >= 0; })) return;
    var mk = String(p.marketKey || ""); if (!AUTO_MARKET_ID[mk]) return;
    if (Number(p.eventDate) && Number(p.eventDate) <= Date.now()) return;
    if (!byMk[mk] || (Number(p.createdAt) || Infinity) < (Number(byMk[mk].createdAt) || Infinity)) /* one without a time is not the first */ byMk[mk] = p; /* the pick made first counts */
  });
  var mks = Object.keys(byMk); if (!mks.length) return null;
  var legs = [];
  for (var i = 0; i < mks.length; i++) {
    var mk = mks[i], t = byMk[mk], bk = ms.books[mk], side = String(t.side || "").toUpperCase();
    if (!bk) continue;
    var book = afBookAt(ms, mk, Number(t.line), side);
    legs.push({ mk: mk, marketKey: mk, pick: String(t.pick || ""), side: side, line: Number(t.line), proj: t.proj, edge: t.edge,
      pSide: Number(t.prob), pAdj: isFiniteVal(t.probAdj) ? Number(t.probAdj) : Number(t.prob), pPush: Number(t.pPush) || 0,
      grade: t.grade, noHistory: t.noHistory === true, book: book || null, paid: t.paid, fromTracked: true, dq: afDqOf(t),
      eventId: t.eventId, bookEventId: t.bookEventId, sourceEventId: t.sourceEventId, homeTeam: t.homeTeam, awayTeam: t.awayTeam, createdAt: t.createdAt, lk: t.lk, resultStatus: "pending", reach: t.reach, openLine: t.openLine, nowOff: t.nowOff, nowLine: t.nowLine, movedAt: t.movedAt });
  }
  var full = legs.filter(isFullPlay); if (!full.length) return null;
  return { status: "play", legs: legs, alts: full, sig: null, lineLookupError: "",
    availableMarkets: ms.availableMarkets, marketLines: ms.marketLines, reason: "" };
}
/* Design: the table fills from saved predictions first, NO PLAY results included; only a match with no valid saved
   prediction is predicted */
function afLinesOfState(ms) { var o = {}; AF_ACTIVE_MARKETS.forEach(function (mk) { if (ms && ms.marketLines && isFiniteVal(ms.marketLines[mk])) o[mk] = { line: ms.marketLines[mk] }; }); return o; }
function afSavedResult(g, ms, f, show) {
  var lg = AF_LEAGUES[g.league]; if (!lg || !ms || !ms.eligible || !ms.ladders) return null;
  var lines = {}; AF_ACTIVE_MARKETS.forEach(function (mk) { var b = ms.books[mk]; if (b) lines[mk] = { line: Number(ms.marketLines[mk]), overBook: b.OVER, underBook: b.UNDER, overPaid: b.paid && b.paid[0], underPaid: b.paid && b.paid[1], from: b.from, ladder: ms.ladders[mk] || [] }; });
  var rows = afSavedRowsFor(f, lines, lg); if (!rows) return null;
  var held = guard(lg, f), legs = rows.map(function (p) {
    if (p.pick !== "NO PLAY" && held[p.mk]) return Object.assign({}, p, { pick: "NO PLAY", no: held[p.mk] });
    return p.pick === "NO PLAY" ? Object.assign({}, p, { no: p.reason || "NO PLAY" }) : p;
  });
  var alts = legs.filter(isFullPlay);
  if (alts.length && !show) trackIt({}, f, lg, alts);
  return { status: alts.length ? "play" : "noplay", legs: legs, alts: alts, sig: null, lineLookupError: "", availableMarkets: ms.availableMarkets, marketLines: ms.marketLines,
    reason: alts.length ? "" : legs.map(function (x) { return ((AF_MARKETS[x.mk] || {}).label || x.mk) + ": " + (x.no || "NO PLAY"); }).join(" | ").slice(0, 400) };
}
