/* PART of index.html. */
function afOutcomeActive(o) { return !(o && (o.isActive === false || String(o.isActive) === "0")); }
function afIsQuarterLine(x) { const v = Number(x) * 4, q = Math.round(v); return Number.isFinite(v) && Math.abs(v - q) < 1e-9 && q % 2 !== 0; }
function afOutcomeSide(mk, o, ev) {
  const id = String(o && (o.id != null ? o.id : o.outcomeId != null ? o.outcomeId : "") || "").trim();
  const d = String(o && (o.desc || o.name || o.label) || "").trim().toLowerCase();
  if (afIsHcp(mk)) {
    if (id === "1714" || /^(home|1)\b/.test(d)) return "OVER";
    if (id === "1715" || /^(away|2)\b/.test(d)) return "UNDER";
    const dn = normName(d.replace(/\([^)]*\)/g, " ")), hn = normName(ev && ev.homeTeamName), an = normName(ev && ev.awayTeamName);
    if (dn && hn && dn === hn) return "OVER"; if (dn && an && dn === an) return "UNDER";
    return "";
  }
  if (id === "12" || /^(over|more|above)\b/.test(d)) return "OVER";
  if (id === "13" || /^(under|less|below)\b/.test(d)) return "UNDER";
  return "";
}
function afSpecLine(mk, spec) {
  const sp = String(spec == null ? "" : spec).toLowerCase();
  if (afIsHcp(mk)) { const m = sp.match(/(?:^|[|;,&])hcp\s*=\s*([+-]?\d+(?:\.\d+)?)(?:[|;,&]|$)/); return m ? -Number(m[1]) + 0 : NaNv; }
  const m = sp.match(/(?:^|[|;,&])total\s*=\s*(\d+(?:\.\d+)?)(?:[|;,&]|$)/); return m ? Number(m[1]) : NaNv;
}
/* Design: lines only. The main line is the one the feed marks favourite (the server marks it: the line whose two sides
   are closest to even), else the middle line. Open lines first; when a market has none open, its listed lines still count. Every
   usable line of the market is the ladder: a whole-number main line looks for its .5 line there. */
function pickMainLine(markets, mk, eventId, ev) {
  const id = AF_MARKETS[mk] && AF_MARKETS[mk].id; if (!id || !eventId) return null;
  const all = (Array.isArray(markets) ? markets : []).filter((m) => m && Number(m.id) === Number(id)).map((m) => {
    const line = afSpecLine(mk, m.specifier), spec = m.specifier == null ? "" : String(m.specifier);
    if (!spec.trim() || !Number.isFinite(line) || afIsQuarterLine(line) || (!afIsHcp(mk) && !(line > 0))) return null;
    const outs = Array.isArray(m.outcomes) ? m.outcomes : [];
    const os = outs.filter((x) => afOutcomeSide(mk, x, ev) === "OVER"), us = outs.filter((x) => afOutcomeSide(mk, x, ev) === "UNDER");
    if (os.length !== 1 || us.length !== 1 || os[0].id == null || us[0].id == null) return null;
    const bk = (o) => ({ eventId: String(eventId), marketId: String(m.id), specifier: spec, outcomeId: String(o.id) });
    return { line, fav: Number(m.favourite) === 1, open: String(m.status == null ? 0 : m.status) === "0" && afOutcomeActive(os[0]) && afOutcomeActive(us[0]), overBook: bk(os[0]), underBook: bk(us[0]), overPaid: PriceRule.price(os[0].paid), underPaid: PriceRule.price(us[0].paid), sporty: m.sporty === true || m.book === "sportybet" ? true : m.book ? false : undefined, from: m.book ? { book: String(m.book), at: Number(m.at) || null } : undefined };
  }).filter(Boolean);
  const open = all.filter((x) => x.open), rows = (open.length ? open : all).sort((a, b) => a.line - b.line);
  if (!rows.length) return null;
  const main = rows.find((x) => x.fav) || rows[Math.floor((rows.length - 1) / 2)];
  const leg = (x) => ({ line: x.line, overBook: x.overBook, underBook: x.underBook, overPaid: x.open ? x.overPaid : null, underPaid: x.open ? x.underPaid : null, sporty: x.sporty, from: x.from });
  return Object.assign(leg(main), { ladder: rows.map(leg) });
}
/* LOCKED INPUT afLinesFromMarkets: owner order, do not change. */
function afLinesFromMarkets(markets, eventId, ev) {
  const out = {};
  AF_ACTIVE_MARKETS.forEach((mk) => { const x = pickMainLine(markets, mk, eventId, ev); out[mk] = afLineBookable(x) ? x : null; });
  return out;
}
/* END LOCKED INPUT */
function afLineBoxValue(mk, line) { return afIsHcp(mk) ? afHcpText(line) : String(line); }
function afFillLineBoxes(odds) {
  AF_ACTIVE_MARKETS.forEach((mk) => {
    const x = odds && odds[mk]; setVal(AF_LINE_IDS[mk][0], x ? afLineBoxValue(mk, x.line) : "");
  });
}
/* Design: The engine never plays a whole-number line. The side is decided on the bookmaker's line, then the pick gets the half point in its own favour:
   UNDER 44 -> UNDER 44.5, OVER 44 -> OVER 43.5, a home side at -3 -> -2.5. A typed line follows the same rule. */
function afHalfLine(line, side) { var n = Number(line); return Number.isInteger(n) ? n + (side === "OVER" ? -0.5 : 0.5) : n; }
function afHalfLeg(x, line, rows) {
  var same = (rows || []).find(function (r) { return Math.abs(Number(r.line) - line) < 1e-6; }); if (same) return { line: line, overBook: same.overBook, underBook: same.underBook, overPaid: same.overPaid, underPaid: same.underPaid, sporty: same.sporty, from: same.from };
  var bk = function (b) { return b ? Object.assign({}, b, { specifier: String(b.specifier || "").replace(/(total\s*=\s*)[+-]?[\d.]+/, "$1" + line).replace(/(hcp\s*=\s*)[+-]?[\d.]+/, "$1" + (0 - line)) }) : b; };
  return { line: line, overBook: bk(x.overBook), underBook: bk(x.underBook), sporty: false }; /* a half line nobody listed is not SportyBet-offered (locked #48) */
}
/* Design: every pick stands on the bookmaker's main line (the owner's order of 22 Dec 2026: no buffer, no forced picks). Only a main line that is a whole number becomes the .5 line in
   the pick's favour, judged again by the model there; when nothing plays at the .5 line nothing is played, never the whole number. */
function afMainLeg(o, side, decAt) {
  if (!o || typeof decAt !== "function" || (side !== "OVER" && side !== "UNDER") || !Number.isInteger(Number(o.line))) return null;
  var h = Object.assign({ ladder: o.ladder }, afHalfLeg(o, afHalfLine(o.line, side), o.ladder)), d = decAt(h);
  return d && d.p ? { dec: d, o: h, steps: 0 } : null;
}
