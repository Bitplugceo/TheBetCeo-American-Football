/* Book on SportyBet directly (owner, 2 Jan 2027, LOCKED #52): catalogue IDs
   only, main line/market only, at most 50 legs, odds display only (never
   sent). One request through the gate's booking lane; lookup by code.
   Made-up data only. Run: node tests/book.test.mjs */
import "./no-pin-open.mjs";
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
globalThis.__TN_GATE_GAP_MS = 0;
const W = (await import("../worker/af-worker.js")).default;
const { _resetLocalGate } = await import("../worker/gate.js");
const { sportyCatalogue } = await import("../worker/book-lines.js");
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + (x === undefined ? "" : " — " + JSON.stringify(x))); } };
const sent = [];
let reply = { bizCode: 10000, data: { shareCode: "AF12AB", shareURL: "https://www.sportybet.com/?shareCode=AF12AB" } };
globalThis.fetch = async (u, init) => { sent.push({ url: String(u), method: (init && init.method) || "GET", body: init && init.body }); return { status: 200, text: async () => JSON.stringify(reply) }; };
const call = async (p, init) => { const r = await W.fetch(new Request("https://af.local" + p, init), {}, { waitUntil() {} }); return { status: r.status, cors: r.headers.get("Access-Control-Allow-Origin"), body: await r.json().catch(() => null) }; };
const post = (sel) => call("/sporty/book", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ selections: sel }) });
const leg = { eventId: "sr:match:61234567", marketId: "225", specifier: "total=44.5", outcomeId: "12" };

_resetLocalGate();
let r = await post([leg, { eventId: "sr:match:61234568", marketId: "223", specifier: "hcp=-3.5", outcomeId: "1714" }]);
ok("SportyBet code made from catalogue IDs", r.status === 200 && r.body.ok && r.body.data.shareCode === "AF12AB" && r.cors === "*", r.body);
ok("one POST to orders/share, IDs/specifier only, no odds sent", sent.length === 1 && sent[0].url === "https://www.sportybet.com/api/ng/orders/share" && sent[0].method === "POST" &&
  JSON.stringify(JSON.parse(sent[0].body).selections) === JSON.stringify([{ eventId: leg.eventId, marketId: "225", outcomeId: "12", specifier: "total=44.5" }, { eventId: "sr:match:61234568", marketId: "223", outcomeId: "1714", specifier: "hcp=-3.5" }]) && !/odds/.test(sent[0].body), sent[0]);
r = await post([leg, leg]); ok("duplicate market refused before SportyBet", r.status === 400 && /duplicate/.test(r.body.error) && sent.length === 1, r.body);
r = await post([{ eventId: leg.eventId, marketId: "219", specifier: "", outcomeId: "4" }]);
ok("winner market never bookable", r.status === 400 && /not_a_catalogue_market/.test(r.body.error) && sent.length === 1, r.body);
r = await post([{ eventId: leg.eventId, marketId: "225", specifier: "total=44.5|periodnr=1", outcomeId: "12" }]);
ok("non-catalogue specifier refused", r.status === 400 && sent.length === 1, r.body);
r = await post([{ eventId: leg.eventId, marketId: "225", specifier: "total=44.5", outcomeId: "1714" }]);
ok("wrong outcome for the market refused", r.status === 400 && sent.length === 1, r.body);
r = await post(Array.from({ length: 51 }, (_, i) => ({ eventId: "sr:match:" + (61234000 + i), marketId: "225", specifier: "total=44.5", outcomeId: "12" })));
ok("more than 50 legs refused before SportyBet", r.status === 400 && /1_to_50/.test(r.body.error) && sent.length === 1, r.body);
reply = { bizCode: 4300, message: "Market suspended" }; r = await post([leg]);
ok("SportyBet refusal explained", r.status === 422 && r.body.reason === "market_suspended", r.body);
reply = { bizCode: 10000, data: { outcomes: [{ eventId: leg.eventId }] } };
r = await call("/sporty/booking?code=af12ab");
ok("booking code looked up on SportyBet", r.status === 200 && r.body.ok && sent[sent.length - 1].url.endsWith("orders/share/AF12AB"), r.body);
r = await call("/sporty/booking?code=!!"); ok("bad code refused", r.status === 400, r.body);

/* catalogue rows: main line/market only, odds kept for display only */
const ev = { checkedAt: 1000, markets: [
  { id: 225, specifier: "total=43.5", status: 0, favourite: 0, outcomes: [{ id: "12", desc: "Over 43.5", isActive: 1, odds: 2.1 }, { id: "13", desc: "Under 43.5", isActive: 1, odds: 1.7 }] },
  { id: 225, specifier: "total=44.5", status: 0, favourite: 1, outcomes: [{ id: "12", desc: "Over 44.5", isActive: 1, odds: "1.85" }, { id: "13", desc: "Under 44.5", isActive: 1, odds: 1.95 }] },
  { id: 219, specifier: "", status: 0, favourite: 1, outcomes: [{ id: "4", isActive: 1, odds: 1.5 }, { id: "5", isActive: 1, odds: 2.5 }] },
  { id: 223, specifier: "hcp=-3.5", status: 2, favourite: 1, outcomes: [{ id: "1714", isActive: 1, odds: 1.9 }, { id: "1715", isActive: 1, odds: 1.9 }] },
  { id: 68, specifier: "total=21.5", status: 0, favourite: 1, outcomes: [{ id: "12", isActive: 0, odds: 1.9 }, { id: "13", isActive: 1, odds: 1.9 }] },
] };
const cat = sportyCatalogue(ev, 1000);
ok("catalogue holds the main row only, listed market only", cat.marketIds.join() === "225,68" && cat.rows.length === 1 && cat.rows[0].specifier === "total=44.5" && cat.rows[0].book === "sportybet", cat);
ok("catalogue odds kept numeric for display", cat.rows[0].outcomes.map((o) => o.odds).join() === "1.85,1.95", cat.rows[0]);
ok("Bangbet only in double-tap mode, sport 16, module joined (LOCKED #53)", /bangbetOnly \? await bangCode\(accepted, "Bangbet code", batch\) : await sportyCode/.test(read("parts/14-auto-parlay/12-book-slip-now.js")) &&
  /BangBook\.make\(legs, \{ sport: 16/.test(read("parts/14-auto-parlay/12-book-slip-now.js")) &&
  /SLIP-BANGBET BEGIN/.test(read("shared/slip-bangbet.js")) && /@@ shared\/slip-bangbet\.js/.test(read("parts/ORDER-index.html")) &&
  !/bangCode/.test(read("parts/14-auto-parlay/13-run-split-02.js") + read("parts/14-auto-parlay/14-run-random.js")));
ok("page books SportyBet directly on single tap, 350ms double tap is Bangbet", /\/sporty\/book/.test(read("parts/14-auto-parlay/12-book-slip-now.js")) && /Book on SportyBet/.test(read("parts/14-auto-parlay/11-render-book.js")) && /\}, 350\);/.test(read("parts/14-auto-parlay/11-render-book.js")));
console.log(`book: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
