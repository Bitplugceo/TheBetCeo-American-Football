/* LOCKED #46: American football is last 5 only (owner, 31 Dec 2026): form, meetings, inputs, worker and tools; no trace of the old window anywhere. */
import fs from "node:fs"; import { createRequire } from "node:module"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + (x === undefined ? "" : " — " + JSON.stringify(x).slice(0, 700))); } };
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
/* zero trace anywhere, shared/ and the joined page included */
const bad = [], walk = (d) => { for (const e of fs.readdirSync(path.join(root, d), { withFileTypes: true })) { const f = d ? d + "/" + e.name : e.name; if (e.isDirectory()) { if (![".git", "node_modules"].includes(e.name)) walk(f); } else if (/\.(js|mjs|cjs|html|md|json|yml|toml)$/.test(e.name)) { const t = read(f); if (/last[-_ ]?1[0]\b|last[-_ ]?t[e]n\b|lastT[e]n|l1[0]/i.test(t)) bad.push(f); } } };
walk("");
ok("no trace of the old window anywhere", !bad.length, bad);
ok("config is 5 / 5 / 5", /lastN: 5, minGames: 5, h2hMax: 5/.test(read("parts/16-debug/01-engine-debug.js")));
ok("input boxes ask 5", /var REQUIRED = 5;/.test(read("parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js")) && !/data-required="1[0]"|max 1[0]|\(Last 1[0]\)/.test(read("parts/09-predict/01-page-league-section.html") + read("parts/09-predict/02-page-h2h-1-h-section.html")));
ok("ratings games are sliced to five and need five", /H\.length < 5 \|\| A\.length < 5/.test(read("parts/08-engine/01-ratings.js")) && /H\.slice\(0, 5\)\.map\(one\), gA: A\.slice\(0, 5\)/.test(read("parts/08-engine/01-ratings.js")));
const espn = await import("../worker/espn.js");
ok("worker meetings cap is five, history defaults to five", espn.H2H_MAX === 5 && espn.lastGames(Array.from({ length: 9 }, (_, i) => ({ id: "g" + i, t: 1000 - i, done: true, ty: 2, h: { id: "1", n: "A" }, a: { id: "2", n: "B" }, hs: 20, as: 10, q: [[7, 3], [3, 0], [7, 7], [3, 0]], qt: [20, 10] })), "1", 2000).length === 5, espn.H2H_MAX);
/* the shared one-rule itself, run as the page runs it */
const req = createRequire(import.meta.url), win = { TableView: req("../shared/table-view.js"), LineWatch: req("../shared/line-watch.js"), GamesUsed: req("../shared/games-used.js") };
win.window = win;
vm.runInNewContext(read("shared/one-rule.js"), win);
const R = win.engineRule;
ok("rule constants are five, five, four", R && R.MEETINGS === 5 && R.FORM === 5 && R.MIN === 4 && R.id === "meetings-form-last5-1", R && [R.MEETINGS, R.FORM, R.MIN, R.id]);
ok("form counts only the newest five", R.form({ A: [9, 9, 9, 1, 1, 1, 1, 1, 1, 1], B: [9, 9, 9, 9, 1, 1, 1, 1, 1, 1] }, 5.5, "OVER").status === "PASS" && R.form({ A: [9, 9, 1, 1, 1, 9, 9, 9, 9, 9] }, 5.5, "OVER").status === "FAIL");
ok("three of five backs a pick, four decided are enough", R.need(5) === 3 && R.form({ A: [9, 9, 9, 1] }, 5.5, "OVER").status === "PASS" && R.form({ A: [9, 9, 9] }, 5.5, "OVER").status === "UNAVAILABLE");
ok("shared words are shown as last five", win.TableView.why({ grade: "A", form: { text: "Team A 4/5", status: "PASS" } }).some((s) => /Form check: last five games/.test(s)) && /last five/.test(win.LineWatch.text(win.LineWatch.judge({ side: "over", first: 10.5, now: 10.5, rule: false }))) && win.GamesUsed.count({ n: 5, season: 3 }) === "3/5 THIS SEASON + 2 OLDER");
ok("shared rule stands in the page order, no local override", read("parts/ORDER-index.html").includes("shared/one-rule.js") && !fs.existsSync(path.join(root, "parts/01-start/05-one-rule-last5.js")));
const dq = req("../shared/data-quality.js");
ok("data quality full window is five, not eight", dq.count(5, true)[0] === "full" && dq.count(4, true)[0] === "thin" && dq.count(3, true)[0] === "insufficient" && dq.count(5, true, 8)[0] === "full", [dq.count(5, true), dq.count(4, true)]);
const settings = await import("../tools/settings-core.mjs");
ok("settings research windows are last five only", JSON.stringify(settings.WIN) === "[5]" && settings.CFG.every((c) => c[0] === 5) && !/last 20|\[20,/.test(read("tools/settings-core.mjs")), settings.WIN);
console.log((fail ? "FAIL" : "PASS") + " last 5 only: " + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
