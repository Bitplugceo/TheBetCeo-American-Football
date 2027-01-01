/* Split part 1 of 2 of tools/lines-core.mjs (maximum-split pilot; behaviour unchanged). */
import * as S from "../worker/lines-sport.js";
/* Design: Line history, second half (first half: worker/lines.js). Bangbet's
   answers the Worker put away unread are folded into one file per game day:
   first line, every move, last line before the start and the final score.
   Owner, 1 Jan 2027: Bangbet lines only, values only: no odds, chance or
   price is recorded, and no other bookmaker is read.
     games[id] = { t, h, a, l, c, li, hn, an, hi, ai, si, r, void, bb: { first, last, seen, n, s, m: { "<market>": { o, c, mv } } } }
     o, c: first and last list of lines [time, rows]; a row: [line, null, flags]
     mv: every move [time, main line, null, null, 0 open 1 closed]
     s: when Bangbet looked at the game, in minutes, each as the difference to the one before
   Old day files may still hold other bookmakers' records; nothing reads them. */
/* a slash in the name of a competition ("Europe/Africa") does not mean doubles, only one in the names of the players does */
export const blocked = (league, h, a) => S.BLOCKED.test(league.join(" ").replace(/\//g, " ") + " " + h + " " + a);
export const MAIN = 1, CLOSED = 2;
export const HOUR = 3600e3; export const OPEN_BEFORE_MS = 2 * HOUR, CLOSE_WITHIN_MS = 45 * 60e3;
export const dayOf = (ms) => new Date(ms).toISOString().slice(0, 10);
export const r2 = (x) => Math.round(x * 100) / 100, whole = (x) => x != null && String(x).trim() !== "" && Number.isInteger(Number(x)) && Number(x) >= 0, number = (x) => { const m = /(\d+)$/.exec(String(x == null ? "" : x)); return m ? Number(m[1]) : null; };
export const part = (text, name) => { const m = new RegExp("(?:^|[&|])" + name + "=([^&|]*)").exec(String(text || "")); return m ? m[1] : null; };

/* what Bangbet (bb) answered, as books.js keeps it: lines { "225|44.5": 1 main / 0 }
   and the closed lines in shut. raw: [[the kept answer, the game in its list], ...].
   Line values only; an old kept copy's odds are dropped unread. */
export function packBook(raw, src, at) {
  const g = [];
  for (const one of Array.isArray(raw) ? raw : []) {
    const [k, x] = Array.isArray(one) ? one : []; if (!k || !(k.start > k.at) || blocked([k.league || ""], k.home, k.away)) continue; const m = {};
    const row = (key, r) => { const [box, l] = key.split("|"), [id, q] = box.split(":"); if (S.SPORTY.includes(id)) (m[q ? id + "." + q : id] = m[q ? id + "." + q : id] || []).push([Number(l || 0)].concat(r)); };
    for (const key of Object.keys(k.lines || {})) row(key, [null, k.lines[key] === 1 ? MAIN : 0]);
    if (!k.lines) for (const key of Object.keys(k.p || {})) row(key, [null, 0]); /* old copy: line values only */
    for (const key of Object.keys(k.shut || {})) row(key, [null, CLOSED]);
    for (const key of Object.keys(m)) m[key].sort((a, b) => a[0] - b[0]);
    const league = String(k.league || ""), cut = league.indexOf(" - ");
    if (Object.keys(m).length) g.push({ i: Number(k.id), t: k.start, h: String(k.home || ""), a: String(k.away || ""), hi: number(x && x.hi), ai: number(x && x.ai), l: cut > 0 ? league.slice(cut + 3) : league, li: number(x && x.t), c: cut > 0 ? league.slice(0, cut) : "", m });
  }
  return { v: 1, src, at, g };
}
/* one piece as the Worker put it away */
/* a piece of a bookmaker no longer read folds to nothing and is deleted */
export const unpack = (p) => (p.src === "bb" ? packBook(p.raw, p.src, p.at) : p && p.src ? { v: 1, src: p.src, at: p.at, g: [] } : null);

/* Sportradar's list of every game of one UTC day, with the final score, the score of regular time and each period where the game has them */
export function packScores(js, day, at) {
  const g = [], data = js && js.doc && js.doc[0] && js.doc[0].data, cats = data && data.sport && Array.isArray(data.sport.realcategories) ? data.sport.realcategories : [], team = (x) => { x = x || {}; return [String(x.name || ""), String(x.mediumname || ""), String(x.nickname || ""), String(x.abbr || "")]; }, pair = (x) => (x && whole(x.home) && whole(x.away) ? [Number(x.home), Number(x.away)] : undefined);
  for (const c of cats) for (const t of (c && Array.isArray(c.tournaments) ? c.tournaments : [])) for (const m of (t && Array.isArray(t.matches) ? t.matches : [])) {
    if (!m || !m._id || !m.teams || !m.teams.home || !m.teams.away || blocked([c.name, t.name], m.teams.home.name, m.teams.away.name)) continue;
    const p = m.periods || {}, per = [], px = {}; for (let i = 1; i <= 9; i++) { const x = pair(p["p" + i]); if (!x) continue; if (per.length === i - 1) per.push(x); else px[i] = x; /* after a gap: kept with its own number */ }
    g.push({ i: Number(m._id), t: Number(m._dt && m._dt.uts) * 1000 || 0, h: team(m.teams.home), a: team(m.teams.away), hi: number(m.teams.home.uid), ai: number(m.teams.away.uid), l: String(t.name || ""), li: t._utid != null ? Number(t._utid) : null,
      si: t.seasonid != null ? Number(t.seasonid) : m._seasonid != null ? Number(m._seasonid) : null, c: String(c.name || ""), w: /women|femen|femin|damen|ladies|\bw\b/i.test([c.name, t.name].join(" ")) ? 1 : undefined,
      ng: m.neutralground === true ? 1 : undefined, bo: Number(m.bestofsets) > 0 ? Number(m.bestofsets) : undefined, s: m.status && m.status._id != null ? Number(m.status._id) : null, ms: m.matchstatus != null ? String(m.matchstatus) : undefined, r: pair(m.result), ft: pair(p.ft), p: per.length ? per : undefined, px: Object.keys(px).length ? px : undefined, ot: pair(p.ot) });
  }
  return { v: 1, src: "sr", at, day, g };
}

/* one look at one market: [time, main line, null, null, state: 0 open, 1 closed] */
export function look(at, rows) {
  if (!Array.isArray(rows) || !rows.length) return [at, null, null, null, 1];
  const open = rows.filter((r) => !(r[2] & CLOSED)), use = open.length ? open : rows;
  const main = use.find((r) => r[2] & MAIN) || use[Math.floor((use.length - 1) / 2)];
  return [at, main[0], null, null, open.length ? 0 : 1];
}
export const moved = (a, b) => !a || a[1] !== b[1] || a[4] !== b[4];

/* a bookmaker that lists the teams the other way round is turned to the game's own order */
export const turnRow = (key, r) => (S.SIDED.test(key) ? [0 - r[0], null, r[2]] : r);
export function turn(m) { const out = {}; for (const k of Object.keys(m)) out[S.SWAP[k] || k] = m[k].map((r) => turnRow(k, r)); return out; }

export function newStore() { return { days: new Map(), at: new Map(), changed: new Set() }; }
