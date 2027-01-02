/* Cross-engine fixes, basketball audit issues 101-150 (American football). Made-up data only. */
/* Phase 5 locked notes guarded by this file: , , , , , , , , , , , , , , , , , , — the checks below named by audit issue are their behaviour tests. */
import fs from "node:fs"; import vm from "node:vm";
import { cleanLearnRow } from "../worker/learn.js";
import { evaluateLeagues } from "../worker/league-trust.js";
import { MARKET_IDS } from "../worker/settle.js";
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + (x === undefined ? "" : " — " + JSON.stringify(x).slice(0, 400))); } };
const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const cut = (name) => { const i = html.indexOf("function " + name); let d = 0; const j = html.indexOf("{", i); for (let k = j; k < html.length; k++) { if (html[k] === "{") d++; if (html[k] === "}" && --d === 0) return html.slice(i, k + 1); } throw name; };
const load = (f) => { const s = { console, setTimeout, clearTimeout }; s.window = s; s.globalThis = s; vm.createContext(s); vm.runInContext(fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"), s); return s; };

/* non-numeric candidates are not coerced into lines */
let s = load("shared/line-watch.js");
ok("line-watch rejects boolean/array/blank", s.LineWatch.judge({ side: "over", first: true, now: 44.5, step: 1 }) === null && s.LineWatch.judge({ side: "over", first: [44.5], now: 44.5, step: 1 }) === null && s.LineWatch.judge({ side: "over", first: " ", now: 44.5, step: 1 }) === null);
ok("line-watch keeps numbers and numeric strings", s.LineWatch.judge({ side: "over", first: "44.5", now: 44.5, step: 1 }).first === 44.5);
s = load("shared/edge-lab.js");
s.EdgeLab.pure.use({ engine: "american-football", picks: () => [], market: (p) => p.marketKey, score: () => "", dq: () => null });
ok("edge-lab line-move rejects boolean line, no CLV (LOCKED #50)", s.EdgeLab.pure.clv === undefined && s.EdgeLab.pure.moveOf({ line: true, openLine: 44.5, side: "over" }) === null && s.EdgeLab.pure.moveOf({ line: 44.5, openLine: 45.5, side: "over" }) === -1);
const now = Date.now();
ok("learner rejects boolean line, missing home id, uppercase market", cleanLearnRow({ id: "sr:match:1", mk: "ft", t: now + 36e5, line: true, edge: 1, need: 1, thr: 1, base: 1, lk: "nfl", espnId: "1", hid: "2", at: now }, now) === null && cleanLearnRow({ id: "sr:match:1", mk: "ft", t: now + 36e5, line: 44.5, edge: 1, need: 1, thr: 1, base: 1, lk: "nfl", espnId: "1", hid: "", at: now }, now) === null && cleanLearnRow({ id: "sr:match:1", mk: "FT", t: now + 36e5, line: 44.5, edge: 1, need: 1, thr: 1, base: 1, lk: "nfl", espnId: "1", hid: "2", at: now }, now) === null);

/* H2H edits change the stats signature; history edits hide shown picks */
const els = {}; ["aFTScored", "aFTAllowed", "a1HScored", "a1HAllowed", "bFTScored", "bFTAllowed", "b1HScored", "b1HAllowed", "aFTH2H", "bFTH2H", "a1HH2H", "b1HH2H"].forEach((id) => els[id] = { value: "1" });
let ctx = { document: { getElementById: (id) => els[id] }, console }; vm.createContext(ctx);
vm.runInContext("const PLAYER_FIELDS=['FTScored','FTAllowed','1HScored','1HAllowed']; const AF_H2H_IDS=['aFTH2H','bFTH2H','a1HH2H','b1HH2H'];" + cut("statsSig") + ";this.f=statsSig;", ctx);
const sig0 = ctx.f(); els.aFTH2H.value = "99";
ok("H2H edit changes statsSig", ctx.f() !== sig0);
ok("history inputs invalidate shown picks", /addEventListener\("input", afHistoryEdited\)/.test(html) && /function afHistoryEdited/.test(html));

/* exit flush, wipe relabel, IDB retry, wake generation are wired */
ok("deletion queue flushes on exit with keepalive", /pagehide", \(\) => \{ if \(afDelOut\(\)\.length\) afSendDeleted/.test(html) && /keepalive: true/.test(html));
ok("wipe relabels H2H placeholders", /function clearInputs\(\) \{[\s\S]{0,1400}relabel\(\);/.test(html));
ok("failed IDB save is dirty and retried; hide flushes dirty", /_idbDirty = true; if \(_lsFailed\)/.test(html) && /_idbT \|\| _idbDirty/.test(html));
ok("wake lock has generation + in-flight promise", /_wakeGen\+\+/.test(html) && /if \(_wakeP && _wakeP\.gen === _wakeGen\) return _wakeP;/.test(html));

/* mode switch clears identity and in-flight games retry under the new tag */
ok("predictOne retries when the mode tag changes mid-run", /async function predictOne\(g, ready\) \{[\s\S]{0,300}engineRule\.tag\(\) === tag/.test(html));
ctx = { console, hasStarted: () => false }; vm.createContext(ctx);
vm.runInContext(cut("apWaitAgain") + ";this.f=apWaitAgain;", ctx);
const g = { status: "play", best: {}, alts: [1], src: "tracked", pub: 5, svAt: 6, sig: {}, nPlays: 2, marketResults: [1] };
ctx.f(g);
ok("apWaitAgain clears shadow identity", g.status === "pending" && g.src === "" && g.pub === undefined && g.svAt === undefined && g.sig === undefined && g.nPlays === undefined && g.best === null);

/* a booking with every leg dropped is an error, not a code */
ok("SportyBet bookSafe direct; Bangbet only on double tap (LOCKED #53)", /bookSafe/.test(html) && /sporty\/book/.test(html) && /Book on SportyBet/.test(html) && /bangbetOnly/.test(html) && /}, 350\);/.test(html));

/* saved prediction found under any id form */
ok("saved rows try sr and bare id forms", /ids\.push\("sr:match:" \+ s\)/.test(html) && /ids\.map\(\(id\) => m\[id \+ "\|" \+ mk\]\)/.test(html));

/* booking/random loaders sanitise and cap */
ctx = { console, BK_MAX: 60, root: { localStorage: { getItem: (k) => k === "BK" ? JSON.stringify({ codes: [{ code: "A", batch: "__proto__", legs: "abc", out: [1, "x"], moved: null }, null, { code: 5 }] }) : JSON.stringify({ used: { a: "yes", b: Date.now(), c: Date.now() - 9 * 864e5 }, codes: [null, { code: "R", legs: "xy" }] }) } }, BK_KEY: "BK", RND_KEY: "RND" };
vm.createContext(ctx);
vm.runInContext("var BK={codes:[]}, RND={used:{},codes:[],splitN:8,randN:8};" + cut("bkKeep") + cut("bkClean") + cut("bkLoad") + cut("rndLoad") + ";bkLoad();rndLoad();this.BK=BK;this.RND=RND;", ctx);
ok("bkLoad sanitises legs/out/batch", ctx.BK.codes.length === 1 && ctx.BK.codes[0].legs.length === 0 && ctx.BK.codes[0].out.join() === "x" && ctx.BK.codes[0].batch === "__proto__", ctx.BK);
ok("rndLoad drops non-timestamp/old used and bad codes", Object.keys(ctx.RND.used).join() === "b" && ctx.RND.codes.length === 1 && ctx.RND.codes[0].legs.length === 0, ctx.RND);
ok("random history capped after push", /RND\.codes\.push\([\s\S]{0,200}RND\.codes\.length > BK_MAX/.test(html));
ok("booking batches use a null-prototype index", /idx = Object\.create\(null\)/.test(html));

/* backup damage, prototype groups, fingerprint fields */
s = load("shared/edge-lab.js");
s.EdgeLab.pure.use({ engine: "american-football", picks: () => [{ signature: "a|ft", resultStatus: "win", line: 44.5, side: "OVER" }], market: (p) => p.marketKey, score: () => "", dq: () => null });
let threw = false; try { s.EdgeLab.pure.read(JSON.stringify({ kind: "thebetceo-tracker-backup", engine: "american-football", picks: [{ signature: "a|ft", marketKey: "ft", eventDate: 1e13, resultStatus: "win" }, null] })); } catch (e) { threw = /damaged/.test(e.message); }
ok("backup with a non-object entry is refused whole", threw);
const code1 = s.EdgeLab.pure.print().code;
s.EdgeLab.pure.use({ engine: "american-football", picks: () => [{ signature: "a|ft", resultStatus: "win", line: 99, side: "UNDER" }], market: (p) => p.marketKey, score: () => "", dq: () => null });
ok("fingerprint sees line/side changes", s.EdgeLab.pure.print().code !== code1);
ok("edge-lab groups use a null-prototype map", /function groups\(list, key\) \{ var m = Object\.create\(null\);/.test(fs.readFileSync(new URL("../shared/edge-lab.js", import.meta.url), "utf8")));

/* deleted large-storage values carry a tombstone in the note */
const pr = fs.readFileSync(new URL("../shared/phone-room.js", import.meta.url), "utf8");
ok("phone-room tombstones deleted keys and never restores them", /note\.d\[k\] = Math\.max\(Date\.now\(\)/.test(pr) && /if \(\(note\.d\[k\] \|\| NO_COPY\.test\(k\) && !has\.call\(note\.k, k\)\) && !has\.call\(over, k\)\) \{ todo\[k\] = 1; return; \}/.test(pr));

/* handicap line sanity bound already present */
ctx = { console, NaNv: NaN, AF_MARKETS: { hcp: { label: "Handicap" } }, AF_CONFIG: { lineRange: { hcp: [-45, 45] } }, isFiniteVal: (v) => typeof v === "number" && isFinite(v), afIsQuarterLine: () => false, noPlay: (m, l, p, r) => ({ pick: "NO PLAY", reason: r }) };
vm.createContext(ctx); vm.runInContext(cut("evaluate") + ";this.f=evaluate;", ctx);
ok("impossible handicap lines are NO PLAY", ctx.f("hcp", {}, null, 55.5, {}).pick === "NO PLAY" && ctx.f("hcp", {}, null, 999.5, {}).pick === "NO PLAY");

/* prototype keys are not markets/leagues and cannot pollute */
ok("worker MARKET_IDS has no prototype members", MARKET_IDS.constructor === undefined && MARKET_IDS.__proto__ === undefined && MARKET_IDS.ft === "225");
ok("page market/league maps are null-prototype", /const AF_MARKETS = Object\.assign\(Object\.create\(null\)/.test(html) && /const AF_LEAGUES = Object\.create\(null\)/.test(html) && /AUTO_MARKET_ID = Object\.freeze\(Object\.assign\(Object\.create\(null\)/.test(html));
const rows = []; for (let i = 0; i < 25; i++) rows.push({ lg: "__proto__", play: true, win: i % 2 === 0, t: now - i * 36e5, be: 0.55 });
const trust = evaluateLeagues(rows, null, now);
ok("league named __proto__ is judged, not lost", !!(trust.leagues && trust.leagues["__proto__"]) && Object.prototype.polluted === undefined, trust.counts);

/* a SportyBet event with no readable start time, or a start far from the fixture, is not verified on team names alone */
ctx = { console, NaNv: NaN }; vm.createContext(ctx);
vm.runInContext(cut("afTimestampMs") + cut("afSportyPrematchStatus") + ";this.f=afSportyPrematchStatus;", ctx);
const fix108 = Date.now() + 864e5;
ok("missing/invalid event start is refused", ctx.f({ status: 0 }, fix108).ok === false && ctx.f({ status: 0, estimateStartTime: "soon" }, fix108).ok === false && ctx.f({ status: 0, estimateStartTime: 0 }, fix108).ok === false);
ok("event start far from the fixture is refused", ctx.f({ status: 0, estimateStartTime: fix108 + 30 * 864e5 }, fix108).ok === false && ctx.f({ status: 0, estimateStartTime: fix108 - 3 * 36e5 }, fix108).ok === false);
ok("matching future start is accepted, past start is started", ctx.f({ status: 0, estimateStartTime: fix108 }, fix108).ok === true && ctx.f({ status: 0, estimateStartTime: Date.now() - 36e5 }, Date.now() - 36e5).started === true);

console.log((fail ? "FAIL" : "PASS") + " cross-fixes-c: " + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
