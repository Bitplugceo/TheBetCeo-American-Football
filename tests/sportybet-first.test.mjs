/* LOCKED #48: SportyBet-first (owner, 31 Dec 2026). Only SportyBet-listed
   games/markets/lines may be predicted; Bangbet/Superbet fill inside that universe
   only; not listed or stale catalogue = NO PLAY. */
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass = 0, fail = 0; const ok = (n, c, d) => { if (c) pass++; else { fail++; console.log("FAIL " + n + (d !== undefined ? " | " + JSON.stringify(d).slice(0, 400) : "")); } };
const src = read("parts/08-engine/04-sportybet-first.js");
const ctx = { window: {}, AF_MARKET_OF_ID: { 225: "ft", 68: "h1", 227: "tth", 228: "tta", 223: "hcp" },
  afSpecLine: (mk, spec) => { const m = String(spec || "").match(/(?:total|hcp)=([+-]?[\d.]+)/); return m ? (mk === "hcp" ? -Number(m[1]) : Number(m[1])) : NaN; } };
vm.createContext(ctx); const S = vm.runInContext(src + "\nAF_SPORTY_FIRST;", ctx), now = 1_800_000_000_000;
ok("module exists", !!S);
const markets = [
  { id: 225, specifier: "total=44.5", book: "bangbet", sporty: true },
  { id: 225, specifier: "total=47.5", book: "bangbet" },
  { id: 223, specifier: "hcp=-3.5", book: "sportybet" },
  { id: 68, specifier: "total=21.5", book: "superbet" } ];
const cat = S.catalogue(markets, now - 60000, now);
ok("catalogue known from joined markets", cat.known === true && cat.stale === false, cat);
ok("SportyBet-offered line filled by Bangbet counts", cat.offered("ft", 44.5) === true);
ok("Bangbet-only line is not offered", cat.offered("ft", 47.5) === false);
ok("SportyBet-led handicap counts (home-margin line)", cat.offered("hcp", 3.5) === true);
ok("Superbet-only market is not offered", cat.offered("h1", 21.5) === false && cat.offersMarket("h1") === false);
ok("fill allowed only inside universe", S.fillAllowed(cat, "ft", 44.5) === true && S.fillAllowed(cat, "h1", 21.5) === false);
const rows = [
  { marketKey: "ft", line: 44.5, pick: "OVER 44.5", grade: "A", paid: 1.9, reason: "x" },
  { marketKey: "ft", line: 47.5, pick: "OVER 47.5", grade: "A", paid: 1.9, reason: "x" },
  { marketKey: "h1", line: 21.5, pick: "NO PLAY", grade: "NaN", reason: "x" } ];
S.filterRows(rows, cat);
ok("offered pick stays, labelled bookable", rows[0].pick === "OVER 44.5" && rows[0].bookable === true && /Bookable on SportyBet/.test(rows[0].bookableLabel), rows[0]);
ok("not-listed pick becomes NO PLAY, price cleared", rows[1].pick === "NO PLAY" && rows[1].bookable === false && rows[1].paid === null && /not offered on SportyBet/.test(rows[1].reason), rows[1]);
ok("not-listed NO PLAY row labelled", rows[2].bookable === false && /Not offered/.test(rows[2].bookableLabel), rows[2]);
const stale = S.catalogue(markets, now - 91 * 60000, now);
ok("stale catalogue (>90m) unusable", stale.stale === true && stale.known === false, stale);
const r2 = [{ marketKey: "ft", line: 44.5, pick: "OVER 44.5", grade: "A", paid: 1.9, reason: "x" }];
S.filterRows(r2, stale);
ok("stale catalogue pick becomes NO PLAY", r2[0].pick === "NO PLAY" && /stale|not verified/i.test(r2[0].reason), r2[0]);
const empty = S.catalogue([{ id: 68, specifier: "total=21.5", book: "bangbet" }], now, now);
ok("known-empty catalogue (game not on SportyBet)", empty.known === true && empty.offered("h1", 21.5) === false, empty);
const g = S.guard({ dailyCap: 2, spacingMs: 60000, ttlMs: 240000, backoffMs: 900000 });
ok("guard: fresh cache means no call", g.shouldCall(now, now - 60000).call === false);
ok("guard: stale cache may call", g.shouldCall(now, now - 300000).call === true);
g.recordCall(now); ok("guard: spacing blocks immediate recall", g.shouldCall(now + 1000, 0).why === "spacing");
g.recordRefusal(now + 61000); const b = g.shouldCall(now + 62000, 0);
ok("guard: refusal backoff stops calling", b.call === false && b.why === "backoff" && b.retryAt > now + 62000, b);
ok("guard: backoff doubles", (g.recordRefusal(now + 2000000), g.state().backoffUntil - (now + 2000000) === 1800000), g.state());
/* wiring */
const pick = read("parts/05-games-and-lines/05-pick-main-line.js");
ok("pickMainLine keeps SportyBet offer flag per leg/ladder", /sporty:/.test(pick) && /m\.sporty === true/.test(pick));
ok("invented half line is not SportyBet-offered", /sporty: false/.test(pick));
const legs = read("parts/08-engine/03-predict-legs-02.js");
ok("predict legs enforce bookable + label", /bookable/.test(legs) && /Not offered on SportyBet/.test(legs));
const order = read("parts/ORDER-index.html");
ok("part named in ORDER before predict legs", order.indexOf("04-sportybet-first.js") > -1 && order.indexOf("04-sportybet-first.js") < order.indexOf("03-predict-legs-02.js"));
const notes = JSON.parse(read("tools/locked-notes.json"));
ok("locked note 48 recorded", notes.some((n) => n.n === 48 && /SportyBet/.test(n.title + n.now)));
console.log(`sportybet-first: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
