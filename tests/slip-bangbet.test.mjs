/* LOCKED #52/#53 (owner, 2 Jan 2027): single tap SportyBet only, double
   tap Bangbet only. The SportyBet booking run (shared/slip-book.js): at
   most 50 legs, catalogue main line only, a refused leg is looked for,
   tried on the catalogue main line, left out and named, and the others
   are booked. The restored Bangbet module (shared/slip-bangbet.js) makes
   a code only in double-tap mode. Made-up data only. */
import { createRequire } from "node:module"; const need = createRequire(import.meta.url), S = need("../shared/slip-book.js"), B = need("../shared/slip-bangbet.js");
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

/* restored Bangbet module: American football sport 16, its own spelling/price */
{
  const calls = [];
  const fetch = async (u, init) => {
    calls.push({ u: String(u), body: init.body });
    const js = String(u).endsWith("/match/odds")
      ? { result: 1, data: { betradarId: JSON.parse(init.body).matchId, producer: 3, marketList: [{ markets: [{ id: "225", specifiers: "total=44.5&", active: true, outcomes: [{ id: "12", odds: 1.91, active: true }, { id: "13", odds: 1.83, active: true }] }] }] } }
      : String(u).endsWith("/share") ? { result: 1, data: "BANG16" }
      : { result: 1, data: { items: JSON.parse(calls.find((c) => c.u.endsWith("/share")).body).items } };
    return { status: 200, json: async () => js };
  };
  const br = await B.make([leg(7, "total=44.5")], { sport: 16, name, fetch, slip: S });
  const share = JSON.parse(calls.find((c) => c.u.endsWith("/share")).body);
  ok("Bangbet code made as sr:sport:16, checked once", br.code === "BANG16" && br.checked === true && br.legs.length === 1 &&
    JSON.parse(calls[0].body).sportId === "sr:sport:16" && share.items[0].sportId === "sr:sport:16" &&
    share.items[0].specifiers === "total=44.5&" && share.items[0].odds === 1.91, [br, calls]);
}
console.log(`sportybet code: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
