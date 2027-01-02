/* LOCKED #54 (owner, 2 Jan 2027): slip header exact with Odds before
   booking, Forget clears codes, a code stands once exact-case, manual
   Release of a paused league, old predictions regraded with settlement
   preserved, NO PLAY grade NaN and hidden from Tracked Picks. */
import fs from "node:fs";
const read = (f) => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
let pass = 0, fail = 0;
const ok = (name, cond, extra) => { if (cond) pass++; else { fail++; console.error("FAIL " + name, extra ?? ""); } };

const book = read("parts/14-auto-parlay/11-render-book.js");
ok("slip header exact format with Odds", book.includes('"Slip · " + snapshot.length + " Leg"') && book.includes('" · Odds " + slipOdds.toFixed(2)'));
ok("odds are product of display odds, none invented", /snapshot\.every\(function \(g\) \{ return Number\(g\.best && g\.best\.displayOdds\) > 1; \}\)/.test(book));
ok("snapshot carries displayOdds", read("parts/14-auto-parlay/10-render-all-games-02.js").includes("displayOdds: Number(b.displayOdds) > 1"));

const bind = read("parts/14-auto-parlay/15-bind.js");
const forget = bind.slice(bind.indexOf("function forgetAll()"), bind.indexOf("function bind()"));
ok("Forget clears booking and random codes and says so", /bkReset\(\)/.test(forget) && /rndReset\(\)/.test(forget) && /booking codes are cleared too/.test(forget));

const bk = read("parts/14-auto-parlay/12-book-slip-now-02.js");
ok("bkAdd dedupes by exact code", bk.includes("BK.codes = BK.codes.filter(function (c) { return c.code !== String(code); })"));
ok("copy keeps exact case (data-copy is the stored code)", bk.includes('data-copy="\' + esc(c.code) + \'"'));

const trust = read("parts/12-learner/03-league-trust-html.js");
ok("Release button on paused/probation leagues, wired to worker", trust.includes('data-af-release="') && trust.includes('">Release</button>') && trust.includes('"/af/league-release"'));
const learn = read("worker/learn-03.js");
ok("worker leagueRelease fresh start + log", learn.includes("export async function leagueRelease") && learn.includes('state: "ok", since: 0, releasedAt: now') && learn.includes("manual Release by the owner"));
ok("release route is POST", read("worker/af-worker-01.js").includes('p === "/af/league-release"'));

/* evaluateLeagues: after a manual release old losses do not re-pause,
   new losses can. */
const { evaluateLeagues } = await import("../worker/league-trust.js");
const now = Date.now(), D = 864e5;
const rows = Array.from({ length: 25 }, (_, i) => ({ lg: "USA - NFL", play: true, win: i < 5, t: now - (30 - i) * D / 2 }));
const released = evaluateLeagues(rows, { leagues: { "USA - NFL": { state: "ok", since: 0, releasedAt: now - D } } }, now).leagues["USA - NFL"];
ok("released league not re-paused by old losses", released.state !== "paused" && released.releasedAt === now - D, released);
const newLosses = rows.concat(Array.from({ length: 25 }, (_, i) => ({ lg: "USA - NFL", play: true, win: i < 5, t: now - D + (i + 1) * 36e5 })));
ok("new losses after release can pause again", evaluateLeagues(newLosses, { leagues: { "USA - NFL": { state: "ok", since: 0, releasedAt: now - D } } }, now).leagues["USA - NFL"].state === "paused");

/* regrade behaviour, extracted and run */
const tracker = read("parts/10-tracked-picks/05-render-tracker.js");
ok("NO PLAY hidden from Tracked Picks", tracker.includes('String(p.pick || "").trim().toUpperCase() !== "NO PLAY"'));
const onePick = read("parts/10-tracked-picks/02-one-pick.js");
const src = onePick.slice(onePick.indexOf("const AF_REGRADE_VERSION"));
const picks = [
  { pick: "OVER 44.5", marketKey: "ft", leagueKey: "nfl", line: 44.5, edge: 0.5, grade: "B", resultStatus: "pending", priceReceipt: { x: 1 } },
  { pick: "OVER 44.5", marketKey: "ft", leagueKey: "nfl", line: 44.5, edge: 2.0, grade: "A", resultStatus: "pending" },
  { pick: "OVER 44.5", marketKey: "ft", leagueKey: "nfl", line: 44.5, edge: 0.5, grade: "B", resultStatus: "win", actual: 51, score: "27-24", settledAt: 123 },
  { pick: "HOME", marketKey: "win", leagueKey: "nfl", line: 0, edge: 5, grade: "A", resultStatus: "pending" },
];
const env = {
  g_tracker: { picks }, trackerSave: () => {},
  leagueKeyOf: (v) => ({ nfl: "nfl", ncaaf: "ncaaf" })[String(v).toLowerCase()] || "",
  AF_ACTIVE_MARKETS: ["ft", "h1", "tth", "tta", "hcp"],
  AF_SPORTY_FIRST: { edgePct: (mk, e, line, base) => 100 * Math.abs(e) / (mk === "hcp" ? base : Math.abs(line)), baseTotal: () => 44, needPct: (lk, mk) => ({ ft: 2.0, hcp: 1.8 })[mk] || 2.0 },
};
new Function(...Object.keys(env), src + "; return afRegradeSavedPicks;")(...Object.values(env))();
ok("pending below percentage threshold -> NO PLAY, grade NaN, hidden, receipt stripped",
  picks[0].pick === "NO PLAY" && picks[0].grade === "NaN" && picks[0].nowOff === true && !("priceReceipt" in picks[0]) && picks[0].blockedPick === "OVER 44.5", picks[0]);
ok("pending clearing threshold stays PLAY with grade", picks[1].pick === "OVER 44.5" && picks[1].grade === "A" && picks[1].regradedPlayStatus === "PLAY", picks[1]);
ok("settled keeps result/score/time exactly, verdict beside it",
  picks[2].resultStatus === "win" && picks[2].actual === 51 && picks[2].score === "27-24" && picks[2].settledAt === 123 && picks[2].regradedPlayStatus === "NO PLAY" && picks[2].grade === "NaN" && picks[2].regradeSettledPreserved === true, picks[2]);
ok("winner market regraded NO PLAY", picks[3].pick === "NO PLAY" && picks[3].grade === "NaN", picks[3]);

console.log(`af-owner-2027: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
