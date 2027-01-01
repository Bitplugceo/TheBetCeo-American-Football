/* LOCKED #19 superseded by LOCKED #50: the line recorder keeps Bangbet line
   values only (no odds, chance or price, no other bookmaker), folded into
   day files under the game's own number with final scores. */
import { linesBooks } from "../worker/lines.js"; import * as S from "../worker/lines-sport.js"; import * as L from "../tools/lines-core.mjs"; import { MARKETS } from "../worker/books-sport.js"; import { scoreDays, trouble } from "../tools/lines-job.mjs"; import { late } from "../tools/clock.mjs"; import { JOBS } from "../tools/clock-jobs.mjs";
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } }, eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + ": " + JSON.stringify(a)), j = JSON.stringify;
const T0 = Date.UTC(2026, 11, 22, 12, 0), MIN = 60e3, HOUR = 60 * MIN, START = T0 + 5 * HOUR, SR_ID = 71516156;
const LINES = (step) => ({ ["225|" + (step ? 45 : 44.5)]: 1, "225|41.5": 0, "227|23.5": 1, "228|21.5": 1, "236:1|10.5": 1, "223|-2.5": 1, "219|": 1 }), SHUT = { "236:2|10.5": T0 };
function scores(start, how) {
  const end = how === "end", m = { _id: SR_ID, _seasonid: 139396, _dt: { uts: start / 1000 }, teams: { home: { uid: 4345, name: "Pittsburgh", mediumname: "Pittsburgh Steelers", abbr: "PIT", nickname: "Steelers" }, away: { uid: 4413, name: "Baltimore", mediumname: "Baltimore Ravens", abbr: "BAL", nickname: "Ravens" } }, matchstatus: how === "open" ? "upcoming" : "result", neutralground: false,
    status: { _id: end ? 110 : how === "void" ? 70 : 0 }, result: end ? { home: 19, away: 13, winner: "home" } : {}, periods: end ? { p1: { home: 0, away: 0 }, p2: { home: 10, away: 7 }, p3: { home: 0, away: 0 }, p4: { home: 3, away: 6 }, ft: { home: 13, away: 13 }, ot: { home: 19, away: 13 } } : null };
  return { doc: [{ data: { sport: { realcategories: [{ name: "USA", tournaments: [{ name: "NFL", _utid: 31, seasonid: 139396, matches: [m] }] }] } } }] };
}
const DAY = L.dayOf(START), key = String(SR_ID), TOT = S.TOTAL;
const kept = (at, step = 0, o) => [Object.assign({ v: 2, book: "bangbet", id: key, at, start: START, home: "Pittsburgh Steelers", away: "Baltimore Ravens", league: "USA - NFL", lines: LINES(step), shut: SHUT }, o), { at: START, hi: "77", ai: "78", t: "99" }];
const bb = (at, step, o) => L.packBook([kept(at, step, o)], "bb", at), score = (how, at = T0) => L.packScores(scores(START, how), DAY, at);
function bucket() { const m = new Map(); return { m, puts: 0, get: async (k) => (m.has(k) ? { text: async () => m.get(k) } : null), async put(k, v) { this.puts++; m.set(k, String(v)); } }; }
const raw = (B, src) => [...B.m.keys()].filter((k) => k.startsWith(S.PREFIX + "raw/" + src + "-")).sort();

{ const got = [kept(T0), kept(T0, 1), [{ v: 2, book: "other", id: key, at: T0, start: START, lines: {} }, null], null], P = bucket();
  eq([await linesBooks(P, got, T0), P.puts, await linesBooks(P, [], T0), await linesBooks(null, got, T0)], [{ bb: 2 }, 1, {}, {}], "Bangbet: one piece; nothing for anybody else");
  const one = JSON.parse(P.m.get(raw(P, "bb")[0])); eq([one.src, one.at, one.n], ["bb", T0, 2], "piece mark/time/count");
  eq([L.unpack(one).src, L.unpack(one).g.length, L.unpack({ src: "sb", raw: {}, at: 1 }).g.length, L.unpack({ src: "sp", raw: {}, at: 1 }).g.length], ["bb", 2, 0, 0], "old pieces of bookmakers no longer read fold to nothing"); }

const A = bb(T0).g[0];
eq(Object.keys(A.m).sort(), ["223", "225", "227", "228", "236.1", "236.2"], "Bangbet markets, winner 219 never recorded");
eq(A.m["225"], [[41.5, null, 0], [44.5, null, 1]], "rows are line values with main flag, no chance/price");
eq(A.m["236.2"], [[10.5, null, 2]], "closed line row");
ok(!/odds|price|1\.9/.test(j(A)), "no odds anywhere in a packed piece");
ok(Object.keys(MARKETS).filter((id) => id !== "219").every((id) => S.SPORTY.includes(id)), "every recorded market is kept, winner excluded");
eq([A.i, A.t, A.l, A.c, A.hi, A.ai, A.li], [SR_ID, START, "NFL", "USA", 77, 78, 99], "game identity");
ok(bb(START).g.length === 0, "a game that has begun gives no line");
ok(L.packBook([kept(T0, 0, { league: "World - Simulated Reality League" }), null, [null, null], [{}]], "bb", T0).g.length === 0 && L.packBook(null, "bb", T0).g.length === 0, "simulated and non-answers left out");
{ const old = L.packBook([[Object.assign(kept(T0)[0], { v: 1, lines: undefined, p: { "225|44.5": [1.9, 1.9] } }), kept(T0)[1]]], "bb", T0);
  eq(old.g[0].m["225"], [[44.5, null, 0]], "an old copy's odds are dropped, line value kept"); }

eq(L.look(7, [[44.5, null, 1 | 2], [41.5, null, 0]]), [7, 41.5, null, null, 0], "an open line goes before a closed main line");
eq(L.look(7, [[44.5, null, 1 | 2], [41.5, null, 2]]), [7, 44.5, null, null, 1], "every line closed: told as closed, main kept");
eq(L.look(7, [[47.5, null, 2], [44.5, null, 2], [41.5, null, 2]]), [7, 44.5, null, null, 1], "no main marked: the middle line");
ok(L.fairLine === undefined, "no fair/chance line any more");

{ const st = L.newStore(); let used = 0; L.foldPiece(st, score("open"));
  for (let i = 0; i <= 20; i++) used += L.foldPiece(st, bb(T0 + i * 15 * MIN, i < 10 ? 0 : 1));
  const day = st.days.get(DAY), g = day[key], b = g.bb, x = b.m[TOT], was = A.m[TOT], then = bb(T0, 1).g[0].m[TOT], end = START - 15 * MIN;
  eq([used, Object.keys(day)], [20, [key]], "20 looks before the start at one game");
  eq([b.n, b.first, b.last, b.seen], [20, T0, end, end], "every look timed");
  eq([x.o, x.c, x.mv], [[T0, was], [end, then], [L.look(T0, was), L.look(T0 + 150 * MIN, then)]], "first list, last list, one move, no prices");
  ok(g.t === START && !g.r && g.st, "game still open");
  const before = j([...st.days]); eq([L.foldPiece(st, bb(end, 1)), j([...st.days]) === before], [0, true], "a piece read twice changes nothing");
  const s2 = L.newStore(); L.loadDay(s2, DAY, JSON.parse(j({ games: day }))); L.foldPiece(s2, score("end", START + 4 * HOUR));
  eq([s2.days.get(DAY)[key].r.r, s2.days.get(DAY)[key].r.ft], [[19, 13], [13, 13]], "final score");
  const cov = L.coverage(s2.days.get(DAY), START + 6 * HOUR);
  eq([cov.games, cov.of, cov.score, cov.bb.first, cov.bb.last], [1, 1, 100, 100, 100], "coverage counts Bangbet only");
  ok(cov.sb === undefined && cov.sp === undefined, "no other bookmaker in coverage"); }

{ const st = L.newStore(); L.foldPiece(st, score("open"));
  L.foldPiece(st, bb(T0, 0, { home: "Baltimore Ravens", away: "Pittsburgh Steelers" }));
  const g = st.days.get(DAY)[key];
  eq(g.bb.m["223"].c[1], [[2.5, null, 1]], "teams the other way round: handicap turned to the game's order");
  eq([g.h, g.a], ["Pittsburgh", "Baltimore"], "game keeps its own order"); }

{ eq(scoreDays(Date.UTC(2026, 11, 22, 13), false), ["2026-12-21", "2026-12-22"], "every hour two lists");
  eq(scoreDays(Date.UTC(2026, 11, 22, 12), false).length, 7, "every six hours seven");
  const seen = L.pieceCount(), good = { at: T0 - MIN, bangbet: { okAt: T0 - MIN } };
  eq(trouble(good, seen, T0), "no score list was read", "no scores is an error"); seen.sr.pieces = 2;
  eq(trouble(good, seen, T0), null, "a time without games is none");
  ok(/stands still/.test(trouble(null, seen, T0)), "a reader that stands still is an error");
  const shut = { at: T0 - MIN, bangbet: { okAt: T0 - 4 * HOUR, err: "list http_403" } };
  ok(/Bangbet has let no read through for 240 min/.test(trouble(shut, seen, T0)), "Bangbet refusing is an error: " + trouble(shut, seen, T0));
  seen.bb.pieces = 1; eq(trouble(shut, seen, T0), null, "pieces arriving is no error");
  const run = (min, status, conclusion) => ({ created_at: new Date(T0 - min * MIN).toISOString(), status: status || "completed", conclusion: conclusion || "success" }), J = JOBS["shadow-run.yml"];
  ok(!late(J, [run(60)], T0) && late(J, [run(100)], T0), "a late job is started once"); }

{ const g = (first, last, more) => Object.assign({ t: START, bb: { first: START - first * HOUR, last: START - last * HOUR } }, more),
    day = { a: g(5, 0.25, { r: { r: [1, 0] } }), b: g(0.5, 0.5), c: g(5, 5), d: { t: START, r: { r: [1, 0] } } },
    c = L.coverage(day, START + 5 * HOUR);
  eq(c, { games: 3, of: 4, bb: { games: 3, first: 66.7, last: 66.7, lastMin: 30 }, score: 50 }, "shares of a partly covered day"); }
console.log("line recorder (sport " + S.SPORTRADAR + "): " + pass + " passed, " + fail + " failed"); if (fail) process.exit(1);
