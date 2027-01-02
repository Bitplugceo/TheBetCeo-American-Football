/* Design (owner, 2 Jan 2027, LOCKED #52): one game's prediction lines are
   Bangbet's main lines; Diana books on SportyBet directly, so SportyBet's
   catalogue also carries, per listed market, its main line row exactly as
   listed (event/market/outcome IDs and specifier) for the booking code,
   with its odds for display only. Nothing older than 90 minutes counts;
   a market Bangbet shows only closed keeps its line, marked shut. Odds
   decide nothing. */
import { MARKETS, NAMES, PART_WORD } from "./books-sport.js"; import { MAX_AGE_MS, crossed } from "./books.js";
const NTH = { 1: "1st", 2: "2nd", 3: "3rd", 4: "4th", 5: "5th" };
const boxOf = (key) => key.split("|")[0], lineOf = (key) => { const s = key.split("|")[1]; return s === "" ? null : s.includes(",") ? s : Number(s); };
const group = (o, ok = () => true) => { const out = {}; for (const k of Object.keys(o || {})) if (ok(k)) (out[boxOf(k)] = out[boxOf(k)] || []).push(k); return out; };

/* SportyBet's catalogue for one game: which of our markets it lists open,
   when that was read, and the main line row of each listed market exactly
   as SportyBet lists it (catalogue IDs + specifier; odds display only).
   Main line/market only: one row per market, the favourite-marked line,
   else the most balanced, else the middle. A row whose two outcomes are
   not both open is not bookable (no row), though the market still counts
   as listed for the market-level check. */
export function sportyCatalogue(ev, at) {
  if (!ev || !Array.isArray(ev.markets)) return null;
  const byId = {};
  for (const m of ev.markets) {
    const id = String(m && m.id);
    if (!m || !NAMES[id] || m.suspended === true || !(m.status == null || String(m.status) === "0")) continue;
    const spec = String(m.specifier || ""), want = id === "223" ? /^hcp=[+-]?\d+(?:\.\d+)?$/ : /^total=\d+(?:\.\d+)?$/;
    if (!want.test(spec)) continue;
    const outs = (Array.isArray(m.outcomes) ? m.outcomes : []).filter((o) => o && o.id != null && !(o.isActive === false || String(o.isActive) === "0"));
    const ids = MARKETS[id][0];
    if (outs.length !== 2 || !ids.every((x) => outs.some((o) => String(o.id) === x))) continue;
    const odds = ids.map((x) => { const o = outs.find((y) => String(y.id) === x), n = Number(o && o.odds); return n > 1 && n < 1000 ? n : null; });
    const row = { id, name: NAMES[id], specifier: spec, status: 0, favourite: 1, book: "sportybet",
      outcomes: ids.map((x, i) => { const o = outs.find((y) => String(y.id) === x); return Object.assign({ id: x, desc: String(o.desc || o.name || ""), isActive: 1 }, odds[i] ? { odds: odds[i] } : {}); }) };
    const gap = odds[0] && odds[1] ? Math.abs(1 / odds[0] - 1 / odds[1]) : Infinity;
    (byId[id] = byId[id] || []).push({ row, fav: Number(m.favourite) === 1, gap });
  }
  const rows = Object.keys(byId).sort((a, b) => Number(a) - Number(b)).map((id) => {
    const list = byId[id];
    return (list.find((x) => x.fav) || list.slice().sort((a, b) => a.gap - b.gap)[0] || list[Math.floor((list.length - 1) / 2)]).row;
  });
  const ids = [...new Set(ev.markets.filter((m) => m && NAMES[String(m.id)] && m.suspended !== true && (m.status == null || String(m.status) === "0")).map((m) => String(m.id)))];
  return { marketIds: ids, rows, at: Number(at) || Number(ev.checkedAt) || null };
}
function market(copy, key, open, main, names, table, catalogue) {
  const [id, part] = boxOf(key).split(":"), [ids, ln, pn, set, words] = MARKETS[id], l = lineOf(key), two = ids[0] === "12" ? ["Over", "Under"] : ids[0] === "74" ? ["Yes", "No"] : [names.home, names.away];
  const text = String(table[id]).replace(/\bQ\b/, part ? (NTH[part] || part + "th") + " " + PART_WORD : "").replace(/\bH\b/, names.home).replace(/\bA\b/, names.away);
  return { id, name: text, desc: text, specifier: [...Object.keys(set || {}).map((k) => k + "=" + set[k]), ...(ln ? [].concat(ln).map((k, i) => k + "=" + String(l).split(",")[i]) : []), part ? pn + "=" + part : ""].filter(Boolean).join("|"),
    status: open ? 0 : 2, favourite: main ? 1 : 0, cbMain: main, suspended: !open, book: "bangbet", at: copy.at,
    sportyMarket: catalogue ? catalogue.marketIds.includes(String(id)) : null,
    outcomes: ids.map((o, i) => ({ id: o, desc: words ? words[i] : ids.length === 3 && ids[1] === "2" ? [names.home, "Draw", names.away][i] : two[i] || "", isActive: open ? 1 : 0 })) };
}
/* copies: the kept Bangbet copy of one game (at most one counts). catalogue:
   sportyCatalogue() or null. Returns { markets, books, confirm, lead, at } or
   null when Bangbet has no line of the last 90 minutes. */
export function joinLines(copies, names, now, catalogue = null, table = NAMES) {
  const fit = (copies || []).filter((c) => c && c.book === "bangbet" && c.lines && now - c.at >= -60e3 && now - c.at <= MAX_AGE_MS);
  const first = names && names.home && names.away ? names : fit.find((c) => c.home) || {};
  const copy = fit.find((c) => !(c.home && c.away && crossed(c, first)));
  if (!copy) return null;
  const served = (k) => Object.prototype.hasOwnProperty.call(table, boxOf(k).split(":")[0]);
  const open = group(copy.lines, served), shut = group(copy.shut, (k) => served(k) && now - copy.shut[k] <= MAX_AGE_MS);
  const boxes = new Set([...Object.keys(open), ...Object.keys(shut)]), markets = [], confirm = { boxes: 0, listed: 0, unlisted: 0, closed: 0 };
  for (const box of [...boxes].sort((a, b) => a.localeCompare(b, "en", { numeric: true }))) {
    confirm.boxes++;
    const id = box.split(":")[0];
    if (catalogue) (catalogue.marketIds.includes(String(id)) ? confirm.listed++ : confirm.unlisted++);
    if (!open[box]) {
      const keys = shut[box], main = keys[Math.floor((keys.length - 1) / 2)]; confirm.closed++;
      for (const k of keys) markets.push(market(copy, k, false, k === main, names, table, catalogue));
      continue;
    }
    const main = open[box].find((k) => copy.lines[k] === 1) || open[box][Math.floor((open[box].length - 1) / 2)];
    for (const k of open[box]) markets.push(market(copy, k, true, k === main, names, table, catalogue));
  }
  if (!markets.length) return null;
  return { markets, confirm, lead: "bangbet", leadName: "Bangbet", at: copy.at,
    books: { bangbet: { at: copy.at, ageMs: Math.max(0, now - copy.at), boxes: Object.keys(open).length, leads: confirm.boxes } } };
}
/* the games as one list, each game once: Bangbet's list plus SportyBet's
   stored games (for the catalogue check and identity), same game number */
export function joinGames(all, sporty, now) {
  const out = new Map(), num = (v) => (/(\d+)$/.exec(String(v == null ? "" : v)) || [])[1] || "";
  for (const e of sporty || []) { const id = num(e && e.eventId); if (!id || !(e.estimateStartTime > now)) continue; const cat = e.sport && e.sport.category || {}; out.set(id, { id, at: Number(e.estimateStartTime), home: e.homeTeamName, away: e.awayTeamName, hi: num(e.homeTeamId), ai: num(e.awayTeamId), t: num(e.__tid), tn: String(e.__tn || ""), c: num(cat.id), cn: String(e.__tcat || cat.name || ""), from: "sportybet" }); }
  const G = all && all.bangbet && all.bangbet.games || {};
  for (const id of Object.keys(G)) { const g = G[id]; if (!(g.at > now) || !g.h || !g.a) continue; const had = out.get(id), i = g.l.indexOf(" - ");
    if (had) { if (Number(g.s) > 0) had.at = g.at; had.hi = had.hi || g.hi || ""; had.ai = had.ai || g.ai || ""; had.from = "both"; continue; }
    out.set(id, { id, at: g.at, home: g.h, away: g.a, hi: g.hi || "", ai: g.ai || "", t: g.t || "", tn: i > 0 ? g.l.slice(i + 3) : g.l, c: g.c || "", cn: i > 0 ? g.l.slice(0, i) : "", from: "bangbet" }); }
  return [...out.values()].sort((a, b) => a.at - b.at || Number(a.id) - Number(b.id));
}
