/* LOCKED #43 as superseded by LOCKED #50: the slip is mixed over leagues and
   markets and ranked by push-counted win chance only. No odds, price or EV
   decides or is shown (shared/slip-mix.js). */
import fs from "fs"; import { createRequire } from "module"; const need = createRequire(import.meta.url), at = (f) => new URL("../" + f, import.meta.url).pathname;
const M = { exports: {} }; new Function("module", fs.readFileSync(at("shared/slip-mix.js"), "utf8"))(M); const S = M.exports; let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + (x === undefined ? "" : " " + JSON.stringify(x))); } }, J = JSON.stringify;
const x = (game, league, market, p, push) => ({ game, league, market, p, push });
ok("no EV/allows/worth price gate", S.ev === undefined && S.allows === undefined && S.worth === undefined);
ok("strength is push-counted win chance", Math.abs(S.strength(x(1,"a","b",0.6,0.5)) - 0.3) < 1e-9 && Number.isNaN(S.strength(x(1,"a","b",NaN))));
ok("there is nothing left to set", !("level" in S) && !("LEVELS" in S) && S.MAX >= 999);
{ const P = [x(1, "de", "ft", 0.70), x(2, "de", "ft", 0.698), x(3, "de", "ft", 0.697), x(4, "es", "ft", 0.697), x(5, "au", "h1", 0.696)];
  ok("strongest first, then of nearly equal picks the other league and the other market", J(S.pick(P, 3)) === "[0,4,3]", S.pick(P, 3));
  ok("a clearly stronger pick is not given up for the mix", J(S.pick([x(1, "de", "ft", 0.8), x(2, "de", "ft", 0.79), x(3, "es", "h1", 0.7)], 2)) === "[0,1]");
  ok("every game once, and never filled up", J(S.pick(P, 50).slice().sort()) === "[0,1,2,3,4]" && S.pick(P.concat(P), 50).length === 5);
  ok("no legs, no pool", !S.pick(P, 0).length && !S.pick([], 8).length); }
ok("of one game the market that fits the others is taken", J(S.pick([x(1, "de", "ft", 0.70), x(2, "es", "ft", 0.690), x(2, "es", "h1", 0.687)], 2)) === "[0,2]");
{ const g = (n, league, l) => { const picks = l.map(([marketKey, win]) => ({ marketKey, win, book: { eventId: "1", marketId: "2", outcomeId: "3" } })); return { g: { key: n, league }, picks, main: picks[0], backups: picks.slice(1) }; },
  G = () => [g("a", "de", [["ft", 0.7]]), g("b", "de", [["ft", 0.69], ["h1", 0.68]]), g("c", "es", [["ft", 0.688]])], names = (t) => t.map((r) => r.g.key + r.main.marketKey + (r.off ? "-" : "")).join();
  const e = S.table(G(), 2); ok("the table: strongest on top, another market of a game becomes its main pick", names(e) === "aft,cft,bh1" && e[2].backups[0].marketKey === "ft", names(e));
  ok("the head line says what is left out", S.said(2) === " · 2 games left out" && S.said(1) === " · 1 game left out" && S.said(0) === ""); }
{ const P = (g, p, trial, market) => ({ game: g, league: "l" + g, market: market || "m" + g, p, push: 0, trial }), all = S.pick([P(1, 0.6, true), P(2, 0.58, true), P(3, 0.55), P(3, 0.7, true)], 9);
  ok("a market that still proves itself: one pick of it in a slip at most, after all others", JSON.stringify(all) === "[2,0]", all);
  ok("only such picks: one", S.pick([P(1, 0.6, true), P(2, 0.58, true)], 9).length === 1); }
{ const page = fs.readFileSync(at("index.html"), "utf8");
  ok("the page uses it and shows no value/EV check", page.includes("SLIP-MIX BEGIN") && page.includes("LOCKED NOTE #43") && /SlipMix\.(table\(groups|pick\(pool)/.test(page) && !page.includes("Value check") && !page.includes("apEvSeg") && !/cfg\.ev = /.test(page)); }
{ const many = Array.from({ length: 130 }, (_, i) => x("g" + i, "l" + i % 9, "m" + i % 5, 0.6 + i / 1000));
  ok("130 picks are 130 legs in the pool (booking caps a code at 50)", S.pick(many, S.keep({ legs: 8 })).length === 130 && S.keep({}) === S.MAX && S.keep(null) === S.MAX);
  ok("a number she sets herself stays", S.keep({ legs: 12, noCap: 1 }) === 12 && S.pick(many, 12).length === 12);
  ok("the box: All, a number, 0 or all for All; nonsense changes nothing", S.box(S.MAX) === "All" && S.box(12) === "12" && S.typed("all") === S.MAX && S.typed("0") === S.MAX && S.typed(" 30 ") === 30 && Number.isNaN(S.typed("x")) && Number.isNaN(S.typed("")));
  ok("minus begins under the slip of now, plus ends at All", S.step(S.MAX, -1, 12) === 11 && S.step(11, 1, 12) === S.MAX && S.step(5, 1, 12) === 6 && S.step(1, -1, 12) === 1 && S.step(S.MAX, 1, 12) === S.MAX && S.step(S.MAX, -1, 0) === S.MAX); }
/* line-watch publishes no price any more */
if (fs.existsSync(at("shared/line-watch.js"))) {
  const src = fs.readFileSync(at("shared/line-watch.js"), "utf8");
  ok("line-watch carries no paid/price", !/paid/.test(src));
}
console.log("slip mix: " + pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
