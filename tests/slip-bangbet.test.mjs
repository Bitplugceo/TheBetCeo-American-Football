/* LOCKED #52 (owner, 2 Jan 2027): no Bangbet code any more. The SportyBet
   booking run (shared/slip-book.js): at most 50 legs, catalogue main line
   only, a refused leg is looked for, tried on the catalogue main line,
   left out and named, and the others are booked. Odds display only: they
   are never sent and decide nothing. Filename kept: the workflow names it.
   Made-up data only. */
import { createRequire } from "node:module"; const S = createRequire(import.meta.url)("../shared/slip-book.js");
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + " — " + JSON.stringify(x)); } };
const leg = (id, spec, oc, best) => ({ book: { eventId: "sr:match:" + id, marketId: "225", specifier: spec, outcomeId: oc || "12" },
  game: { n: id, best: Object.assign({ marketKey: "ft", side: "OVER", pick: "OVER 44.5", line: 44.5, projection: 52, book: { eventId: "sr:match:" + id, marketId: "225", specifier: spec, outcomeId: oc || "12" } }, best) } });
const name = (v) => "game " + v.game.n;
const refused = () => { const e = new Error("invalid event data"); e.refused = true; return e; };

let sent = [];
let r = await S.run([leg(1, "total=44.5"), leg(2, "total=45.5")], { name, send: async (part) => { sent.push(part.map((v) => v.book.specifier)); return "CODE1"; }, others: () => [] });
ok("a SportyBet code with all legs, sent once, catalogue IDs only", r.code === "CODE1" && r.legs.length === 2 && sent.length === 1 && !/odds/.test(JSON.stringify(sent)), r);

sent = [];
r = await S.run([leg(1, "total=44.5"), leg(2, "total=45.5"), leg(3, "total=46.5")], { name,
  send: async (part) => { sent.push(part.map((v) => v.game.n)); if (part.some((v) => v.game.n === 2)) throw refused(); return "CODE2"; }, others: () => [] });
ok("the refused leg is looked for, left out and named, others booked", r.code === "CODE2" && r.legs.map((v) => v.game.n).join() === "1,3" && r.out.join() === "game 2 (SportyBet does not take this selection now)", r);

S.forget();
const mainRow = [{ id: "225", specifier: "total=46.5", status: 0, favourite: 1, outcomes: [{ id: "12", odds: 1.85, isActive: 1 }, { id: "13", odds: 1.95, isActive: 1 }] },
                 { id: "225", specifier: "total=48.5", status: 0, favourite: 0, outcomes: [{ id: "12", odds: 2.2, isActive: 1 }, { id: "13", odds: 1.65, isActive: 1 }] }];
const g1 = leg(1, "total=44.5");
r = await S.run([g1, leg(2, "total=45.5")], { name,
  send: async (part) => { if (part.some((v) => v.book.specifier === "total=44.5")) throw refused(); return "CODE3"; },
  others: (v) => S.others(v.game, mainRow, (x, row) => ({ game: x, book: row.book })) });
ok("a refused leg moves to the catalogue main line only, never an alternate", r.code === "CODE3" && r.legs[0].book.specifier === "total=46.5" && r.legs[0].game.best.pick === "OVER 46.5", r.legs.map((v) => v.book));
ok("moved leg carries display odds of the booked line", r.legs[0].game.best.displayOdds === 1.85, r.legs[0].game.best);

S.forget(); let threw = "";
await S.run(Array.from({ length: 51 }, (_, i) => leg(i + 1, "total=44.5")), { name, send: async () => "X", others: () => [] }).catch((e) => { threw = e.message; });
ok("more than fifty legs are not sent", /at most 50/.test(threw), threw);
ok("rate limit is no refused game", S.refused({ ok: false, error: "rate_limited", bizCode: 19411 }, 429) === false &&
   S.refused({ ok: false, error: "invalid event data", reason: "selection_not_found", bizCode: 19000 }, 422) === true);
console.log(`sportybet code: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
