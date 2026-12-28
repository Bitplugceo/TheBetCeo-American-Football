/* LOCKED NOTE #1041 (LOCKED #1041): issue 791, LOCKED NOTE #1052 (LOCKED #1052): issue 920, LOCKED NOTE #1077 (LOCKED #1077): issue 1425, LOCKED NOTE #1105 (LOCKED #1105): issue 2042, LOCKED NOTE #1119 (LOCKED #1119): issue 2314. Fixed for good, see LOCKED-NOTES.md. */
/* LOCK-RANK-V1 on the American football page: the real renderRows with the shared lock module and a synthetic tracker
   history. Synthetic numbers only; nothing leaves the page. */
import { createRequire } from "module"; const require = createRequire(import.meta.url); const { chromium } = require("playwright");
import path from "path"; import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0; const ok = (name, c, extra) => { if (c) pass++; else { fail++; console.log("  FAIL " + name + (extra ? " — " + extra : "")); } };
const browser = await chromium.launch(); const page = await browser.newPage();
await page.addInitScript(() => { try { if (!localStorage.getItem("AF_LEAGUE_TRUST_V1")) localStorage.setItem("AF_LEAGUE_TRUST_V1", JSON.stringify({ ok: true, leagues: {}, fetchedAt: Date.now() })); } catch (_e) {} }); /* the league records are there, as on a phone that has asked the learner; without them every pick is held (tests/league-hold-page.test.mjs) */
const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
await page.route("**/*", (r) => r.request().url().startsWith("file:") ? r.continue() : r.abort());
await page.goto("file://" + path.join(__dirname, "..", "index.html"));
await page.waitForTimeout(2500);
const R = await page.evaluate(() => {
  const now = Date.now(), day = 86400e3;
  g_afNumbers.nfl = { n: 200, first: now - 100 * day, last: now - 2 * day, avgTotal: 44, sdTotal: 13.5, avgH1: 21.5, sdH1: 9.5, avgTeam: 22, sdTeam: 9.5, avgTeamH1: 10.75, sdTeamH1: 6.5, sdMargin: 13.5, sdMarginH1: 9, homeEdge: 2, homeEdgeH1: 1, league: "USA - NFL", key: "nfl" };
  const games = (pf, pa) => Array.from({ length: 10 }, (_, i) => ({ id: "g" + i, t: now - (i + 1) * 7 * day, home: i % 2 === 0, ns: false, pf: pf + (i % 3) - 1, pa: pa + (i % 2), pf1: Math.round(pf / 2), pa1: Math.round(pa / 2), oppPF: 22, oppPA: 22, oppPF1: 11, oppPA1: 11 }));
  const gH = games(27, 19), gA = games(18, 24);
  const tot = (id, ln, o, u) => ({ id, specifier: "total=" + ln, status: 0, outcomes: [{ id: "12", desc: "Over " + ln, odds: String(o), isActive: 1 }, { id: "13", desc: "Under " + ln, odds: String(u), isActive: 1 }] });
  const hcp = (x, h, a) => ({ id: 223, specifier: "hcp=" + x, status: 0, outcomes: [{ id: "1714", desc: "Home (" + x + ")", odds: String(h), isActive: 1 }, { id: "1715", desc: "Away (" + (-x) + ")", odds: String(a), isActive: 1 }] });
  const markets = [tot(225, 44.5, 1.9, 1.9), tot(225, 47.5, 2.2, 1.65), tot(68, 21.5, 1.88, 1.92), tot(227, 23.5, 1.9, 1.9), tot(228, 20.5, 1.9, 1.9), hcp(-3.5, 1.9, 1.9), hcp(-6.5, 2.3, 1.6)];
  const ev = { homeTeamName: "Home FC", awayTeamName: "Away FC" };
  const L5 = afLinesFromMarkets(markets, "sr:match:900", ev);
  const odds = Object.assign({ verified: true, fetchedAt: now }, L5);
  const h2h = [0, 1, 2].map((i) => ({ eventId: "m" + i, t: now - (i + 1) * 200 * day, home: 30, away: 14, h1Home: 17, h1Away: 7, ft: 44 + i * 4, h1: 24, tth: 30, tta: 14, hcp: 16 }));
  const res = afPredictLegs({ lg: AF_LEAGUES.nfl, gH, gA, ns: false, odds, h2h, rating: { t: 44.5, d: 17, n: 9, lk: "nfl", trust: { nfl: { t: [0.3, 0.3], d: [0.6, 0.6] }, part: 0 }, open: { nfl: { ft: 1, h1: 1, tth: 1, tta: 1, hcp: 1 } } }, fixture: null, manual: false, learn: false, src: "test" });
  const play = res.rows.find((p) => p.pick !== "NO PLAY");
  if (!play) return { err: "no play produced" };
  const mk = (key, pS) => Object.assign({}, play, { marketKey: key, pSide: pS, grade: "C", odds: 1.9, oddsUsed: 1.9 });
  const none = { pick: "NO PLAY", side: "", reason: "made up" }, run = (hist, rows0) => {
    g_tracker.picks = hist; window.LockRankV1.resetCache();
    const rows = rows0 || [mk("ft", 0.6), mk("h1", 0.56)];
    const table = document.getElementById("results"); table.style.display = "table"; table.innerHTML = "";
    renderRows(table, rows, AF_LEAGUES.nfl, "Home FC", "Away FC", leagueStats(AF_LEAGUES.nfl));
    return { locks: rows.map((p) => [p.marketKey, !!p.isLock, !!p.lockOld, !!p.lockNew, p.lockRule]), text: table.textContent, was: rows.map((p) => p.pick), cells: [...table.rows].filter((r) => r.querySelector("td")).map((r) => { const c = r.cells, l = c[4].querySelector(".lock"); return [c[4].querySelector("span").textContent.replace(/\s+/g, " ").trim(), c[3].textContent.trim(), !!l && l.textContent === "🔒" && getComputedStyle(l).display !== "none"]; }) };
  };
  const a = run([]);
  const hist = [];
  for (let g = 0; g < 400; g++) {
    const t = now - (500 - g) * day;
    hist.push({ signature: "e" + g + "|ft", eventId: "e" + g, leagueKey: "nfl", mv: AF_MODEL_VERSION, marketKey: "ft", prob: 0.6, odds: 1.9, grade: "C", eventDate: t, resultStatus: g % 10 < 4 ? "win" : "loss" });
    hist.push({ signature: "e" + g + "|h1", eventId: "e" + g, leagueKey: "nfl", mv: AF_MODEL_VERSION, marketKey: "h1", prob: 0.56, odds: 1.9, grade: "C", eventDate: t, resultStatus: g % 10 < 7 ? "win" : "loss" });
  }
  const b = run(hist), old = run(hist.map((x) => Object.assign({}, x, { mv: "af-model-2026-12-21-v1" })));
  const wins = Array.from({ length: 400 }, (_, g) => Object.assign({}, hist[2 * g], { signature: "e" + g + "|tth", marketKey: "tth", prob: 0.9, resultStatus: "win" })), three = () => [Object.assign(mk("ft", 0.56), { edge: 9, grade: "B" }), Object.assign(mk("h1", 0.6), { edge: 1 }), Object.assign(mk("tth", 0.9), none)], c = run([], three()), d = run(hist.concat(wins), three()), e = run([], [Object.assign(mk("ft", 0.8), none)]);
  g_tracker.picks = [];
  return { a, b, old, c, d, e };
});
await browser.close();
if (R.err) { console.log("  FAIL " + R.err); process.exit(1); }
ok("no history: the current rule's lock (highest win chance)", JSON.stringify(R.a.locks[0]) === JSON.stringify(["ft", true, true, true, "current"]), JSON.stringify(R.a.locks));
ok("no history: one lock", R.a.locks.filter((x) => x[1]).length === 1);
ok("no history: the why list names the current rule", /Chosen by the current rule/.test(R.a.text));
ok("losing market history: the evidence rule takes the lock", R.b.locks[1][1] === true && R.b.locks[1][4] === "evidence", JSON.stringify(R.b.locks));
ok("the picks of an older formula do not count for the lock", JSON.stringify(R.old.locks) === JSON.stringify(R.a.locks), JSON.stringify(R.old.locks));
ok("the current rule's choice is still recorded", R.b.locks[0][2] === true && R.b.locks[0][1] === false);
ok("the why list names the evidence rule", /Chosen by the evidence rule/.test(R.b.text));
/* weak tests of the list, part 39 */
{ const J = JSON.stringify, two = (l) => J(l.map((x) => x.slice(1)));
  ok("#791 all four marks of both rows, without a history and with one", two(R.a.locks) === '[[true,true,true,"current"],[false,false,false,"current"]]' && two(R.b.locks) === '[[false,true,false,"evidence"],[true,false,true,"evidence"]]', J([R.a.locks, R.b.locks]));
  ok("#920 the lock sign stands on the screen, only at the chosen row", J(R.a.cells.map((c) => c[2])) === "[true,false]" && J(R.b.cells.map((c) => c[2])) === "[false,true]" && R.a.cells[0][0].endsWith(" 🔒") && !R.a.cells[1][0].includes("🔒"), J([R.a.cells, R.b.cells]));
  ok("#1425 the highest win chance is the lock, not the biggest edge or the best grade", two(R.c.locks) === '[[false,false,false,"current"],[true,true,true,"current"],[false,false,false,null]]' && J(R.c.cells.map((c) => c[2])) === "[false,true,false]", J(R.c.locks));
  ok("#2042 a NO PLAY never gets the lock, however high its number and however well its market did", R.d.locks[2][1] === false && R.d.locks[2][3] === false && R.d.locks.filter((x) => x[1]).length === 1 && R.d.cells[2][2] === false && !R.e.locks[0][1] && !R.e.cells[0][2] && !/Chosen by/.test(R.e.text), J([R.d.locks, R.e.locks]));
  ok("#2314 the screen shows the pick and the grade of each row itself", R.c.cells.every((c, i) => { const no = R.c.was[i] === "NO PLAY", n = (/[\d.]+/.exec(R.c.was[i]) || [""])[0]; return no ? /^NO PLAY/.test(c[0]) && c[1] === "NaN" : c[0].includes(n) && n !== "" && c[1] === ["B", "C"][i]; }), J([R.c.was, R.c.cells])); }
ok("no page errors", errors.length === 0, errors.join(" | "));
console.log("American football lock-rank page tests: " + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
