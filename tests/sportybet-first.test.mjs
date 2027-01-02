/* LOCKED #20 and LOCKED #48 are superseded by this. LOCKED #50: owner decisions 1 Jan 2027. No odds/price in any decision
   (no value door, EV, price receipt, CLV/closing, price display/settings);
   odds only transiently to identify the main line and in the Bangbet
   booking payload. Superbet deleted. Lines are Bangbet's only; booking is
   a Bangbet code of at most 50 (owner converts to SportyBet). SportyBet is
   a market-level catalogue check before predicting: market not listed,
   stale or absent catalogue = NO PLAY for that market only, not the game.
   Winner never, last-5, percentage edge thresholds with units shown. */
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const exists = (f) => { try { return !/^\/\* Retired/.test(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (_e) { return false; } }; /* a retired stub holds no code and counts as gone */
let pass = 0, fail = 0; const ok = (n, c, d) => { if (c) pass++; else { fail++; console.log("FAIL " + n + (d !== undefined ? " | " + JSON.stringify(d).slice(0, 400) : "")); } };

/* --- SportyBet market-level catalogue --- */
const src = read("parts/08-engine/04-sportybet-first.js");
const ctx = { window: {}, AF_MARKET_OF_ID: { 225: "ft", 68: "h1", 227: "tth", 228: "tta", 223: "hcp" } };
vm.createContext(ctx); const S = vm.runInContext(src + "\nAF_SPORTY_FIRST;", ctx), now = 1_800_000_000_000;
ok("module exists", !!S && typeof S.marketState === "function");
const cat = S.catalogue(["225", "223"], now - 60000, now);
ok("catalogue known, market-level", cat.known === true && cat.offersMarket("ft") === true && cat.offersMarket("hcp") === true && cat.offersMarket("h1") === false, cat);
ok("listed market bookable whatever the Bangbet line", S.marketState(cat, "ft").bookable === true);
ok("unlisted market not bookable", S.marketState(cat, "h1").bookable === false && /not listed on SportyBet/.test(S.marketState(cat, "h1").why));
const stale = S.catalogue(["225"], now - 91 * 60000, now);
ok("stale catalogue unusable", stale.known === false && stale.stale === true && S.marketState(stale, "ft").bookable === false && /stale/.test(S.marketState(stale, "ft").why));
const absent = S.catalogue(null, 0, now);
ok("absent catalogue unusable, said plainly", absent.known === false && S.marketState(absent, "ft").bookable === false && /not verified|absent/.test(S.marketState(absent, "ft").why));
const empty = S.catalogue([], now, now);
ok("known-empty catalogue: no market listed", empty.known === true && S.marketState(empty, "ft").bookable === false);
const rows = [
  { marketKey: "ft", line: 47.5, pick: "OVER 47.5", grade: "A", reason: "x" },
  { marketKey: "h1", line: 21.5, pick: "OVER 21.5", grade: "A", reason: "x" } ];
S.filterRows(rows, cat);
ok("Bangbet line in a SportyBet-listed market stays (line need not match SportyBet)", rows[0].pick === "OVER 47.5" && rows[0].bookable === true, rows[0]);
ok("unlisted market NO PLAY, other market untouched", rows[1].pick === "NO PLAY" && rows[1].bookable === false && /not listed on SportyBet/.test(rows[1].reason), rows[1]);
ok("no price field is created or cleared", !("paid" in rows[0]) && !("paid" in rows[1]));
const g = S.guard({ dailyCap: 2, spacingMs: 60000, ttlMs: 240000, backoffMs: 900000 });
ok("guard: fresh cache means no SportyBet call", g.shouldCall(now, now - 60000).call === false);
g.recordCall(now); ok("guard: spacing blocks immediate recall", g.shouldCall(now + 1000, 0).why === "spacing");
g.recordRefusal(now + 61000); const b = g.shouldCall(now + 62000, 0);
ok("guard: refusal backoff stops calling SportyBet", b.call === false && b.why === "backoff", b);

/* --- percentage edge thresholds, units --- */
ok("edge pct helper exists", typeof S.edgePct === "function" && typeof S.needPct === "function");
if (typeof S.edgePct === "function") {
  ok("total edge % of line", Math.abs(S.edgePct("ft", 0.9, 45, 44) - 2) < 1e-9, S.edgePct("ft", 0.9, 45, 44));
  ok("spread edge % of league total base, not of a near-zero spread", Math.abs(S.edgePct("hcp", 0.88, 0.5, 44) - 2) < 1e-9, S.edgePct("hcp", 0.88, 0.5, 44));
  ok("need % NFL ft about the old 0.9pt at 44", Math.abs(S.needPct("nfl", "ft") - 2.0) < 0.15, S.needPct("nfl", "ft"));
  ok("need % FBS ft about the old 1.0pt at 55", Math.abs(S.needPct("ncaaf", "ft") - 1.8) < 0.15, S.needPct("ncaaf", "ft"));
  ok("need % NFL hcp about the old 0.8pt on a 44 base", Math.abs(S.needPct("nfl", "hcp") - 1.8) < 0.15, S.needPct("nfl", "hcp"));
  ok("need % FBS hcp about the old 1.0pt on a 55 base", Math.abs(S.needPct("ncaaf", "hcp") - 1.8) < 0.15, S.needPct("ncaaf", "hcp"));
}
const legs = read("parts/08-engine/03-predict-legs.js") + read("parts/08-engine/03-predict-legs-02.js");
ok("predict shows edge in pts and % with need %", /edgePct/.test(legs) && /% of/.test(legs) && /needEdgePct/.test(legs));
ok("predict has no price/EV/receipt gate", !/PriceRule|PriceReceipt|priceReceipt|\.paid|overPaid|underPaid/.test(legs));

/* --- Superbet and price machinery deleted from decisions --- */
const decisionFiles = ["parts/08-engine/04-sportybet-first.js", "parts/08-engine/03-predict-legs-02.js",
  "parts/05-games-and-lines/05-pick-main-line.js", "worker/books-01.js", "worker/books-02.js",
  "worker/book-lines.js", "worker/book-list.js", "worker/books-sport.js", "shared/slip-mix.js",
  "shared/slip-book.js", "shared/slip-bangbet.js", "shared/edge-lab.js"];
for (const f of decisionFiles) ok("no Superbet in " + f, !/superbet/i.test(read(f)));
ok("price-rule deleted", !exists("shared/price-rule.js"));
ok("price-receipt deleted", !exists("shared/price-receipt.js"));
ok("EV lab deleted", !exists("tools/ev-lab.mjs"));
ok("money/price report deleted", !exists("tools/money-core.mjs"));
ok("closing capture deleted", !exists("worker/closing.js"));
const order = read("parts/ORDER-index.html");
ok("page joins no price modules", !/price-rule|price-receipt/.test(order));
ok("slip-mix ranks without EV/price", !/\bev\b|price|paid/i.test(read("shared/slip-mix.js").replace(/\/\*[\s\S]*?\*\//g, "")));
ok("slip-book has no worth/paying price gate", !/worth|paying/.test(read("shared/slip-book.js")));
ok("edge lab has no CLV", !/clv|closing/i.test(read("shared/edge-lab.js")));
ok("SportyBet booking cap is 50", /LIMIT = 50/.test(read("shared/slip-book.js")) && /MAX_BOOK_SELECTIONS = 50/.test(read("worker/book.js")));
const book = read("parts/14-auto-parlay/12-book-slip-now.js");
ok("booking: single tap SportyBet only, double tap Bangbet only (LOCKED #53)", /\/sporty\/book/.test(book) && /bookSafe/.test(book) && /bangbetOnly \? await bangCode/.test(book) && /sport: 16/.test(book) && /Book on SportyBet/.test(read("parts/14-auto-parlay/11-render-book.js")) && /"bangbet"\)/.test(read("parts/14-auto-parlay/11-render-book.js")) && /350/.test(read("parts/14-auto-parlay/11-render-book.js")));
ok("winner never: no winner market active", !/219/.test(read("parts/16-debug/01-engine-debug.js").match(/AF_MARKETS[\s\S]*?AF_ACTIVE_MARKETS[^;]*/)[0]));
const notes = JSON.parse(read("tools/locked-notes.json"));
ok("locked note 50 recorded", notes.some((n) => n.n === 50 && /Bangbet/.test(n.title + n.now) && /1 Jan/.test(n.title + n.now)));

/* LOCKED #51 main line only + SportyBet market only */
ok("no alternate ladder in predict", !/alternateLadder|bestAlternate|altListed/.test(legs + read("parts/08-engine/07-af-intervals.js") + read("parts/08-engine/11-af-supply.js")));
ok("main line judged, NO PLAY stays NO PLAY (no ladder rescue)", /Main line only/.test(legs) && !/q\.ladder\.map/.test(legs));
const unkRows = [{ marketKey: "ft", line: 44.5, pick: "OVER 44.5", grade: "A", reason: "x" }];
S.filterRows(unkRows, absent);
ok("absent SportyBet catalogue = NO PLAY that market", unkRows[0].pick === "NO PLAY" && unkRows[0].bookable === false, unkRows[0]);
ok("locked note 51 recorded", notes.some((n) => n.n === 51 && /Main line only/.test(n.title)));
console.log(`sportybet-first: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
