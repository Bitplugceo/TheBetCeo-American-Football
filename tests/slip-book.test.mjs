/* LOCKED #21 superseded by LOCKED #50: no price gate. Moved-line helpers only
   (shared/slip-book.js): the pick stands on Bangbet's line of now or it does
   not; odds in a row only identify an open line. Made-up data only. */
import { createRequire } from "node:module"; const S = createRequire(import.meta.url)("../shared/slip-book.js");
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + " — " + JSON.stringify(x)); } };
ok("SportyBet booking run stands, no worth/paying odds gate (odds display only)", typeof S.run==="function" && S.worth===undefined && S.paying===undefined && typeof S.why==="function");
ok("cap 50", S.LIMIT===50);
const near=(a,b,d)=>Math.abs(a-b)<d;
ok("chance on a harder line, out of our own number", near(S.chanceOn(0.6914625,10,5),0.59871,2e-4) && S.chanceOn(0.6,4,4)===0.6 && Number.isNaN(S.chanceOn(0.45,4,2)));
/* the line has moved: the game is booked on the bookmaker's line of now */
const row = (id, l, o, u, x) => Object.assign({ id, specifier: "total=" + l, status: 0, outcomes: [{ id: "12", odds: o, isActive: 1 }, { id: "13", odds: u, isActive: 1 }] }, x), bk = (l) => ({ eventId: "sr:match:7", marketId: "225", specifier: "total=" + l, outcomeId: "12" });
const M = [row("225", 162.5, 1.8, 1.95), row("225", 163.5, 1.9, 1.88), row("225", 164.5, 2, 1.75), row("225", 163, 1.89, 1.89), row("68", 80.5, 1.9, 1.9), row("225", 165.5, 2.1, 1.7, { suspended: true }), Object.assign(row("225", 40.5, 1.9, 1.9), { specifier: "quarternr=1|total=40.5" })];
const ln = (x) => S.lines(Object.assign({ book: bk(160.5), markets: M }, x)).map((r) => r.line);
ok("main line only: the main line alone, no alternate lines", ln().join() === "163.5", ln());
ok("main line only: the bookmaker-marked main line alone", ln({ markets: M.map((m) => m.specifier === "total=164.5" ? Object.assign({}, m, { favourite: 1 }) : m) }).join() === "164.5");
ok("main line only: exact pick line first, then main, nothing else", ln({ want: 162.5 }).join() === "162.5,163.5", ln({ want: 162.5 }));
ok("other lines: a side that is closed is no line", !ln({ markets: [Object.assign(row("225", 163.5, 1.9, 1.9), { outcomes: [{ id: "12", odds: 1.9, isActive: 0 }, { id: "13", odds: 1.9, isActive: 1 }] })] }).length);
const game = (x) => ({ home: "H", away: "A", best: Object.assign({ marketKey: "ft", pick: "OVER 160.5", line: 160.5, projection: 170, book: bk(160.5) }, x) }), sh = (x, line, from) => { const g = S.shift(game(x), { line, from: from === undefined ? 160.5 : from, book: bk(line) }); return g && [g.best.pick, g.best.line, g.best.movedFrom].join("|"); };
ok("the pick stands on the new line", sh({}, 163.5) === "OVER 163.5|163.5|OVER 160.5", sh({}, 163.5));
ok("a line beyond the engine's own number is no pick any more", sh({ projection: 162 }, 163.5) === null && sh({ pick: "UNDER 160.5", projection: 150 }, 148.5) === null && sh({ pick: "UNDER 160.5", projection: 150 }, 158.5) === "UNDER 158.5|158.5|UNDER 160.5");
const hc = (x, line, from) => sh(Object.assign({ marketKey: "handicap", projection: null }, x), line, from);
ok("handicaps: both sides, and written from the other team's side", hc({ pick: "TEAM A -3.5", line: -3.5, providerLine: -3.5 }, -4.5, -3.5) === "TEAM A -4.5|-4.5|TEAM A -3.5" && hc({ pick: "TEAM B +3.5", line: -3.5, providerLine: -3.5 }, -4.5, -3.5) === "TEAM B +4.5|-4.5|TEAM B +3.5" && hc({ pick: "TEAM A -3.5", line: -3.5, providerLine: 3.5 }, 4.5, 3.5) === "TEAM A -4.5|-4.5|TEAM A -3.5" && hc({ pick: "HOME +1.5", line: 1.5 }, 2.5, 1.5) === "HOME +2.5|2.5|HOME +1.5" && hc({ pick: "HOME -3.5", line: -3.5 }, 4.5, 3.5) === "HOME -4.5|-4.5|HOME -3.5", [hc({ pick: "TEAM B +3.5", line: -3.5, providerLine: -3.5 }, -4.5, -3.5), hc({ pick: "HOME -3.5", line: -3.5 }, 4.5, 3.5)]);
{ const b = S.shift(game({ line: 163, pick: "OVER 163", push: 0.2, pushProbability: 0.2, pPush: 0.2 }), { line: 163.5, from: 163, book: bk(163.5) }).best; ok("on a half line no push can come back", JSON.stringify([b.push, b.pushProbability, b.pPush, b.back]) === "[0,0,0,false]", b); }
{ const got = S.lines({ book: bk(160.5), markets: M }); ok("the main line comes with its catalogue numbers and display odds for the booking", JSON.stringify(got[0]) === JSON.stringify({ line: 163.5, from: 160.5, book: Object.assign(bk(163.5), { odds: 1.9 }) }), got); }
ok("a derived or not-open market is no line", !ln({ markets: [row("225", 163.5, 1.9, 1.9, { derived: true }), row("225", 164.5, 1.9, 1.9, { status: 1 })] }).length);
console.log("slip-book moved lines: " + pass + " passed, " + fail + " failed"); if (fail) process.exit(1);
