import { serverSaysUnlocked } from "./page-unlocked.mjs";
/* Booking a slip (the owner's order of 23 Dec 2026): a line that has moved is booked on the line of now and named, a game is left out only when nothing of its market fits, and one refused leg
   does not stop the others. The page's own code runs over a made-up line list; nothing leaves the page. */
import { createRequire } from "module"; const require = createRequire(import.meta.url); const { chromium } = require("playwright");
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + (x === undefined ? "" : " — " + JSON.stringify(x).slice(0, 1200))); } };
const browser = await chromium.launch(), page = await browser.newPage(), errors = [], sent = [], KO = Math.floor(Date.now() / 1000) * 1000 + 5 * 36e5; let bad = () => false;
page.on("pageerror", (e) => errors.push(String(e)));
await page.addInitScript(serverSaysUnlocked, true);
await page.route("**/*", async (r) => { const u = r.request().url(); if (u.startsWith("file:")) return r.continue(); if (u.includes("/lock/v1/check")) return r.fulfill({ status: 200, headers: { "Access-Control-Allow-Origin": "*" }, contentType: "application/json", body: JSON.stringify({ ok: true, configured: false }) }); if (u.includes("bet-api.bangbet.com")) return r.fulfill(bangbet(r)); if (paused && u.includes("/sporty/book")) return r.fulfill({ status: r.request().method() === "OPTIONS" ? 204 : 429, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" }, contentType: "application/json", body: JSON.stringify({ ok: false, error: "rate_limited", retryAfter: 600 }) }); if (!u.includes("/sporty/book")) return r.abort();
  const H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" }; if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: H });
  const S = JSON.parse(r.request().postData()).selections; sent.push(S); return S.some(bad) ? r.fulfill({ status: 422, headers: H, contentType: "application/json", body: JSON.stringify({ ok: false, error: "invalid event data, no market there", reason: "selection_not_found", bizCode: 19000 }) }) : r.fulfill({ status: 200, headers: H, contentType: "application/json", body: JSON.stringify({ ok: true, data: { shareCode: "CODE01" } }) }); });
/* a made-up Bangbet: one game with one line */
let paused = false, items = [], bangShare = 0, bangOdds = []; function bangbet(r) {
  const u = r.request().url(), H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" }, js = (o) => ({ status: 200, headers: H, contentType: "application/json", body: JSON.stringify(o) }); if (r.request().method() === "OPTIONS") return { status: 204, headers: H };
  if (u.endsWith("/match/odds")) { bangOdds.push(JSON.parse(r.request().postData())); const id = JSON.parse(r.request().postData()).matchId; return js({ result: 1, data: { betradarId: id, producer: 3, marketList: [{ markets: [{ id: "225", specifiers: "total=44.5&", active: true, outcomes: [{ id: "12", odds: 1.91, active: true }, { id: "13", odds: 1.83, active: true }] }] }] } }); }
  if (u.endsWith("/share")) { bangShare++; items = JSON.parse(r.request().postData()).items; return js({ result: 1, info: "success", data: "Mback1" }); } return js({ result: 1, data: { items } }); }
await page.goto("file://" + new URL("../index.html", import.meta.url).pathname); await page.waitForTimeout(2500);
const args = { KO };
await page.evaluate(({ KO }) => {
  const T = window.TTAutoParlay._book, run = async (games) => { const pf = T.preflightLegs(games), skipped = pf.skipped, a = await T.validateLegs(pf.candidates, skipped); let b = { legs: [], moved: [] }; if (a.length) try { b = await T.bookSafe(a, skipped, null); } catch (e) { b.err = String(e); } return { code: b.code, err: b.err, legs: b.legs.map((v) => [v.game.home, v.book.specifier, v.book.outcomeId].join(" ")), moved: b.moved, skipped }; };
  const m = (id, k, l, st, fav) => ({ id, specifier: (id === "223" ? "hcp=" : "total=") + l, status: st || 0, favourite: fav ? 1 : 0, outcomes: (id === "223" ? [["1714", "Home (" + l + ")"], ["1715", "Away (" + -l + ")"]] : [["12", "Over " + l], ["13", "Under " + l]]).map((x) => ({ id: x[0], desc: x[1], isActive: 1, paid: 1.95 })) });
  const lists = { 1: [m("225", 0, 44.5, 0, 1), m("225", 0, 45.5)], 2: [m("225", 0, 45.5), m("225", 0, 46.5, 0, 1), m("225", 0, 47.5)], 3: [m("225", 0, 52.5, 0, 1)], 4: [m("223", 0, -4.5, 0, 1), m("223", 0, -5.5)], 5: [m("223", 0, -9.5, 0, 1)], 6: [m("225", 0, 41.5, 0, 1), m("225", 0, 42.5)] };
  const cat = { 1: [m("225", 0, 44.5, 0, 1)], 2: [m("225", 0, 46.5, 0, 1)], 3: [m("225", 0, 52.5, 0, 1)], 4: [m("223", 0, -4.5, 0, 1)], 5: [m("223", 0, -9.5, 0, 1)], 6: [m("225", 0, 41.5, 0, 1)] };
  Object.values(cat).flat().forEach((r) => r.outcomes.forEach((o) => { o.odds = 1.85; delete o.paid; }));
  afFetchVerifiedPrematchEvent = async (f) => { const id = String(f.eventId).replace(/\D/g, ""), l = lists[id]; return l ? { ev: { homeTeamName: "Home " + id, awayTeamName: "Away " + id, markets: l, sportyMarkets: cat[id].map((r) => r.id), sportyCatalogue: cat[id], catalogueAt: Date.now() }, id, bookEventId: "sr:match:" + id } : { err: "no such game" }; };
  const G = (id, mk, side, line, own, spec, oc) => ({ key: "k" + id, value: "sr:match:" + id, home: "Home " + id, away: "Away " + id, league: "nfl", eventDate: new Date(KO).toISOString(), best: { marketKey: mk, side, pick: mk === "hcp" ? (side === "OVER" ? "HOME " + (line > 0 ? -line : "+" + -line) : "AWAY " + (line > 0 ? "+" + line : line)) : side + " " + line, line, projection: own, win: 0.75, pAdj: 0.75, evp: 0.75, missing: [], book: { eventId: "sr:match:" + id, marketId: AUTO_MARKET_ID_T[mk], specifier: spec, outcomeId: oc } } });
  const AUTO_MARKET_ID_T = { ft: "225", hcp: "223" }; window.__run = run; window.__G = G;
}, args);
let R = await page.evaluate(() => __run([__G(1, "ft", "OVER", 44.5, 50, "total=44.5", "12"), __G(2, "ft", "OVER", 44.5, 50, "total=44.5", "12"), __G(3, "ft", "OVER", 44.5, 50, "total=44.5", "12"), __G(4, "hcp", "OVER", 3.5, 7, "hcp=-3.5", "1714"), __G(5, "hcp", "OVER", 3.5, 7, "hcp=-3.5", "1714")]));
const slip = (S) => (S || []).map((s) => [String(s.eventId).replace("sr:match:", ""), s.marketId, s.specifier, s.outcomeId].join(" "));
ok("one slip went out, and it holds the right match, market, line and side of every leg and nothing else", sent.length === 1 && slip(sent[0]).join(";") === "1 225 total=44.5 12;2 225 total=46.5 12;4 223 hcp=-4.5 1714" && R.legs.length === sent[0].length && R.legs.every((x, i) => slip(sent[0])[i].endsWith(x.split(" ").slice(-2).join(" "))), sent);
ok("exactly the legs that moved are named as moved, with the old and the new line", R.moved.join(";") === "Home 2 vs Away 2: OVER 44.5 → OVER 46.5;Home 4 vs Away 4: HOME -3.5 → HOME -4.5", R.moved);
ok("what is left out is named with its own reason", /^Home 3 vs Away 3 \(SportyBet main line is 52\.5 now and the pick does not stand on it\);Home 5 vs Away 5 \(SportyBet main line is 9\.5 now and the pick does not stand on it\)$/.test(R.skipped.join(";")), R.skipped);
ok("the line that stands is booked as it is", R.legs.includes("Home 1 total=44.5 12"), R);
ok("a total that moved is booked on the main line of now", R.legs.includes("Home 2 total=46.5 12") && R.moved.some((t) => /OVER 44\.5 → OVER 46\.5/.test(t)), R);
ok("a handicap that moved goes along, with the right sign", R.legs.includes("Home 4 hcp=-4.5 1714") && R.moved.some((t) => /HOME -3\.5 → HOME -4\.5/.test(t)), R);
ok("a line beyond the engine's own number is no pick any more and is named", R.code === "CODE01" && R.legs.length === 3 && R.skipped.length === 2 && R.skipped.some((t) => /Home 3/.test(t)) && R.skipped.some((t) => /Home 5/.test(t)), R);
bad = (s) => s.specifier === "total=41.5"; sent.length = 0;
R = await page.evaluate(() => __run([__G(1, "ft", "OVER", 44.5, 50, "total=44.5", "12"), __G(6, "ft", "OVER", 41.5, 50, "total=41.5", "12")]));
ok("a refused leg is left out and named; no alternate line is tried (main line only)", R.code === "CODE01" && R.legs.join() === "Home 1 total=44.5 12" && R.skipped.some((x) => /Home 6/.test(x)), R);
ok("the code holds the one good leg only", R.legs.length === 1 && R.moved.length === 0, R);
ok("the slip that was refused, a search for the leg that is to blame, and one good slip: what stands on the code is what was sent last", sent.length >= 2 && slip(sent[sent.length - 1]).join(";") === "1 225 total=44.5 12", sent.map(slip));
/* LOCKED #53: single tap SportyBet only, double tap Bangbet only.
   SportyBet pauses on a single tap: no code, and no Bangbet backup code. */
bad = () => false; paused = true; const sentBefore = sent.length;
const Z = await page.evaluate(async () => { const T = window.TTAutoParlay._book, out = document.createElement("div"), btn = document.createElement("button"); document.body.appendChild(out); await T.bookSlip([__G(1, "ft", "OVER", 44.5, 50, "total=44.5", "12")], btn, out, T.snapKey(), "sportybet"); return { text: out.textContent, codes: (JSON.parse(localStorage.getItem("AF_AP_BOOKINGS_V1") || "{}").codes || []) }; });
ok("single tap SportyBet only: SportyBet pauses, no code saved, Bangbet never asked", Z.codes.length === 0 && /Could not book on SportyBet/.test(Z.text) && !/Bangbet/.test(Z.text) && bangShare === 0 && bangOdds.length === 0, [Z, bangShare, bangOdds]);
/* double tap (mode bangbet): Bangbet only, even while SportyBet pauses */
const Y = await page.evaluate(async () => { const T = window.TTAutoParlay._book, out = document.createElement("div"), btn = document.createElement("button"); document.body.appendChild(out); await T.bookSlip([__G(1, "ft", "OVER", 44.5, 50, "total=44.5", "12")], btn, out, T.snapKey(), "bangbet"); return { text: out.textContent, codes: (JSON.parse(localStorage.getItem("AF_AP_BOOKINGS_V1") || "{}").codes || []) }; });
ok("double tap Bangbet only: Bangbet code saved once, no SportyBet booking call", Y.codes.length === 1 && Y.codes[0].code === "Mback1" && /Bangbet/.test(Y.codes[0].label) && /Booked on Bangbet/.test(Y.text) && sent.length === sentBefore, [Y, sent.length, sentBefore]);
ok("Bangbet asked as American football sr:sport:16 with its own spelling and price", bangOdds.length === 1 && bangOdds[0].sportId === "sr:sport:16" && items.length === 1 && items[0].sportId === "sr:sport:16" && items[0].specifiers === "total=44.5&" && items[0].odds === 1.91 && items[0].outcomeId === "12", [bangOdds, items]);
const Y2 = await page.evaluate(async () => { const T = window.TTAutoParlay._book, out = document.createElement("div"), btn = document.createElement("button"); document.body.appendChild(out); await T.bookSlip([__G(1, "ft", "OVER", 44.5, 50, "total=44.5", "12")], btn, out, T.snapKey(), "bangbet"); return (JSON.parse(localStorage.getItem("AF_AP_BOOKINGS_V1") || "{}").codes || []); });
ok("same Bangbet slip again: code stands once, never duplicated", Y2.filter((c) => c.code === "Mback1").length === 1, Y2);
/* the real button: one click waits 350ms then SportyBet; two quick clicks Bangbet */
paused = false;
await page.evaluate(() => { const P = window.TTAutoParlay; P._t.ctx.tableSel = [__G(1, "ft", "OVER", 44.5, 50, "total=44.5", "12")]; P._t.renderBook(); });
const btnText = await page.evaluate(() => document.getElementById("apBook").textContent);
const shareBeforeTap = bangShare, sentBeforeTap = sent.length;
await page.evaluate(() => document.getElementById("apBook").click());
await page.waitForFunction(() => (JSON.parse(localStorage.getItem("AF_AP_BOOKINGS_V1") || "{}").codes || []).some((c) => c.code === "CODE01"), null, { timeout: 8000 });
await page.waitForTimeout(300);
let codesNow = await page.evaluate(() => (JSON.parse(localStorage.getItem("AF_AP_BOOKINGS_V1") || "{}").codes || []));
ok("button reads Book on SportyBet; single click books SportyBet only", /Book on SportyBet/.test(btnText) && codesNow.filter((c) => c.code === "CODE01").length === 1 && bangShare === shareBeforeTap && sent.length > sentBeforeTap, [btnText, codesNow, bangShare, sent.length]);
const sentBeforeDouble = sent.length;
await page.evaluate(() => { const b = document.getElementById("apBook"); b.click(); b.click(); });
await page.waitForTimeout(900);
codesNow = await page.evaluate(() => (JSON.parse(localStorage.getItem("AF_AP_BOOKINGS_V1") || "{}").codes || []));
ok("double click books Bangbet only: no SportyBet call, no duplicate code", bangShare === shareBeforeTap + 1 && sent.length === sentBeforeDouble && codesNow.filter((c) => c.code === "Mback1").length === 1 && codesNow.filter((c) => c.code === "CODE01").length === 1, [codesNow, bangShare, sent.length, sentBeforeDouble]);
ok("no page errors", errors.length === 0, errors); await browser.close(); console.log("booking: " + pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
