/* Split part 1 of 3 of worker/books.js. */
import { PREFIX, SPORT, MARKETS, PER_RUN, BLOCKED, AHEAD_H, FAR_MIN } from "./books-sport.js";
/* Design (owner, 1 Jan 2027): lines are Bangbet's only. SportyBet is read
   elsewhere, as a cached market-level catalogue check.
   Bangbet names a game by the same number, so no game is matched by team
   names. The timer reads the soonest games first, a few in each run; a game
   that is opened is read at that moment (booksNow). A refusal is left alone
   for longer and longer. Odds in a Bangbet answer are used only transiently
   to identify open lines and the main line; they are never stored or sent
   to the page, and decide no pick. */
export const MIN = 60e3, HOUR = 36e5, LIST_MS = 72 * HOUR;
export const BOOKS = {
  bangbet: { list: "https://bet-api.bangbet.com/api/bet/match/list", event: "https://bet-api.bangbet.com/api/bet/match/odds", listEveryMs: 30 * MIN, perRun: PER_RUN, dailyCap: PER_RUN * 250 },
};
export const BOOKS_PREFIX = PREFIX, AHEAD_MS = AHEAD_H * HOUR, MAX_AGE_MS = 90 * MIN, MAX_BYTES = 1500000;
export const PAUSE0 = 15 * MIN, PAUSE_MAX = 6 * HOUR, own = (o, k) => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null);
export const readEvery = (toStart) => (toStart <= 1.5 * HOUR ? 25 * MIN : toStart <= 6 * HOUR ? 55 * MIN : FAR_MIN * MIN);
export const line = (v) => { const n = v == null || String(v).trim() === "" ? NaN : Number(v); return Number.isFinite(n) ? n : null; };
const openOdds = (v) => { const n = typeof v === "number" || typeof v === "string" && v.trim() ? Number(v) : NaN; return n > 1 && n < 1000 ? n : null; };

/* Bangbet lines of one game: { lines: { "225|44.5": 1 main / 0, "223|-3.5": 0 },
   shut: { key: 1 } }. The key is the market number, the part of the game when
   it has one, and the line as Bangbet writes it. Odds identify the open
   lines and which is main (closest to even); they go no further. */
export function bangbetLines(body, shut = {}) {
  const found = {}, groups = body && body.data && Array.isArray(body.data.marketList) ? body.data.marketList : [];
  const each = (m) => {
    if (!m || typeof m !== "object") return;
    if (!Array.isArray(m.outcomes)) { for (const k of Object.keys(m)) if (Array.isArray(m[k])) m[k].forEach(each); return; }
    const M = own(MARKETS, String(m.id)); if (!M) return; const [ids, ln, part, set] = M, all = ln ? [].concat(ln) : [];
    const spec = {}; for (const x of String(m.specifiers || "").split(/[&|]/)) { const at = x.indexOf("="); if (at > 0) spec[x.slice(0, at)] = x.slice(at + 1); }
    if (Object.keys(spec).some((k) => !all.includes(k) && k !== part && !(set && set[k] === spec[k])) || set && Object.keys(set).some((k) => spec[k] !== set[k])) return;
    const ls = all.map((k) => line(spec[k])), l = ls.includes(null) ? null : ls.join(","), q = part ? (/^[1-9]$/.exec(spec[part] || "") || [])[0] : ""; if (l === null || q === undefined) return;
    const key = m.id + (q ? ":" + q : "") + "|" + l, side = (id) => m.outcomes.find((x) => x && String(x.id) === id);
    const odds = ids.map((id) => { const o = side(id); return o && o.active !== false ? openOdds(o.odds) : null; });
    if (m.active !== false && odds.every((x) => x !== null)) found[key] = Math.abs(1 / odds[0] - 1 / odds[1]);
    else if (ids.every(side)) shut[key] = 1; /* closed for the moment: the line is known */
  };
  groups.forEach(each);
  const lines = {}, best = {};
  for (const k of Object.keys(found)) { const box = k.split("|")[0]; if (best[box] === undefined || found[k] < found[best[box]] - 1e-9) best[box] = k; }
  for (const k of Object.keys(found)) lines[k] = best[k.split("|")[0]] === k ? 1 : 0;
  for (const k of Object.keys(shut)) if (lines[k] !== undefined) delete shut[k];
  return lines;
}
/* a kept copy of before 1 Jan 2027 held odds pairs; read it once, transiently,
   as lines with a main mark, and never write the odds back */
export function linesOfKept(copy) {
  if (copy && copy.lines && typeof copy.lines === "object") return copy.lines;
  const p = copy && copy.p || {}, lines = {}, best = {};
  for (const k of Object.keys(p)) { const v = p[k]; if (!Array.isArray(v) || v.length !== 2 || !(v[0] > 1 && v[1] > 1)) continue;
    const gap = Math.abs(1 / v[0] - 1 / v[1]), box = k.split("|")[0];
    if (!best[box] || gap < best[box].gap - 1e-9) best[box] = { k, gap }; lines[k] = 0; }
  for (const box of Object.keys(best)) lines[best[box].k] = 1;
  return lines;
}
export const last = (v) => (/(\d+)$/.exec(String(v == null ? "" : v)) || [])[1] || "";
export const gameOf = (m, at) => ({ at, h: String(m.homeTeamName || ""), a: String(m.awayTeamName || ""), l: String(m.tournamentName || ""), c: last(m.categoryId), t: last(m.tournamentId), hi: last(m.homeTeamId), ai: last(m.awayTeamId) });
export function bangbetGames(body, now) {
  const out = {}, groups = body && body.data && Array.isArray(body.data.data) ? body.data.data : null; if (!groups) return null;
  for (const g of groups) for (const m of g && Array.isArray(g.matchVoList) ? g.matchVoList : []) {
    const id = (/^sr:match:(\d{1,12})$/.exec(String(m && (m.betradarId || m.id) || "")) || [])[1], at = Number(m && m.scheduledTime);
    if (!id || !(at > now) || m.virtualTag || m.simTag || BLOCKED.test(String(m.tournamentName || ""))) continue;
    out[id] = gameOf(m, at);
  }
  return out;
}
export async function ask(deps, url, init) {
  let r; try { r = await deps.fetch(url, init); } catch (e) { return { error: "no_answer" }; }
  if (r.status !== 200) return { error: "http_" + r.status, refused: r.status === 403 || r.status === 429 || r.status === 451 };
  const text = await r.text(); if (text.length > MAX_BYTES) return { error: "too_large" };
  try { return { body: JSON.parse(text) }; } catch (_e) { return { error: "not_json", refused: /<html|<!doctype/i.test(text.slice(0, 200)) }; }
}
export const POST = (o) => ({ method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(o) }), GET = { headers: { "Accept": "application/json" } };
export const listOf = {
  bangbet: async (deps, now, page) => { const r = await ask(deps, BOOKS.bangbet.list, POST({ sportId: "sr:sport:" + SPORT, pageNo: page, pageSize: 300 })); return r.error ? r : { games: bangbetGames(r.body, now), more: Number(r.body.data && r.body.data.total) > page * 300 }; },
};
export const readOf = {
  bangbet: async (deps, id) => { const r = await ask(deps, BOOKS.bangbet.event, POST({ sportId: "sr:sport:" + SPORT, matchId: "sr:match:" + id, producer: 3 })); if (r.error) return r; const d = r.body && r.body.data; if (!d || String(d.betradarId || d.id) !== "sr:match:" + id) return { error: "other_game" }; const shut = {}, lines = bangbetLines(r.body, shut); return { lines, shut, g: gameOf(d, Number(d.scheduledTime)) }; },
};
export const boxes = (lines) => new Set(Object.keys(lines || {}).map((k) => k.split("|")[0])).size;
export function nextGames(games, now, n, wanted) {
  return Object.keys(games || {}).filter((id) => { const g = games[id], left = g.at - now; return left > 0 && left <= AHEAD_MS && now - (Number(g.r) || 0) >= readEvery(left) - 30e3 && (!wanted || wanted(id, g)); })
    .sort((x, y) => games[x].at - games[y].at || (Number(games[x].r) || 0) - (Number(games[y].r) || 0)).slice(0, n);
}
