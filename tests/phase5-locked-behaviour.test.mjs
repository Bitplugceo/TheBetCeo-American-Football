/* Phase 5 / audit issue 193 (): behaviour tests for locked notes,
   run on the real functions. Made-up data only, no live services.
   A locked note that names this file in its "test" field is guarded by the behaviour
   below, not only by a text snippet: 
   
   
   .
   Run: node tests/phase5-locked-behaviour.test.mjs */
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
import { check } from "../tools/locked-notes.mjs";
const req = createRequire(import.meta.url);
let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + (x === undefined ? "" : " — " + JSON.stringify(x).slice(0, 400))); } };

/* / issue 193: the guard itself — a signature-only snippet is
   weak, a behaviour-carrying snippet is not, a missing behaviour test fails,
   and no note is weak. */
{
  ok("signature-only snippet is weak", check([{ n: 1, title: "t", was: "w", now: "n", file: "index.html", has: ["function foo(a, b)"] }]).some((b) => /signature/.test(b)));
  ok("behaviour snippet is not weak", !check([{ n: 1, title: "t", was: "w", now: "n", file: "index.html", has: ["if (a === b) return c;"] }]).some((b) => /signature/.test(b)));
  ok("gone snippet is not weak", check([{ n: 1, title: "t", was: "w", now: "n", file: "index.html", gone: ["oldFaultThatIsNotThere()"] }]).length === 0);
  ok("named behaviour test that is missing fails",
    check([{ n: 1, title: "t", was: "w", now: "n", file: "index.html", has: ["function"], test: "tests/no-such.test.mjs" }])
      .some((b) => /behaviour test/.test(b)));
  ok("no note is weak", !check().some((b) => /signature/.test(b)), check());
}

/* a refused leg goes to another line of the same market. */
{
  const S = req("../shared/slip-book.js");
  const row = (l, o, u) => ({ id: "225", specifier: "total=" + l, status: 0, outcomes: [{ id: "12", odds: o, isActive: 1 }, { id: "13", odds: u, isActive: 1 }] });
  const M = [row(44.5, 1.9, 1.9), row(45.5, 1.85, 1.95), row(46.5, 2.0, 1.8)];
  const g = { home: "H", away: "A", best: { marketKey: "ft", pick: "OVER 43.5", line: 43.5, projection: 50, book: { eventId: "sr:match:7", marketId: "225", specifier: "total=43.5", outcomeId: "12" } } };
  const others = S.others(g, M, (n, r) => ({ pick: n.best.pick, line: r.line }));
  ok("refused leg is offered other lines, balanced first",
    others.length === 3 && others[0].line === 44.5 && others.every((o) => o.pick === "OVER " + o.line), others);
  const beyond = S.others({ ...g, best: { ...g.best, projection: 44 } }, M, (n, r) => r.line);
  ok("a line beyond the engine's own number is no pick", beyond.length === 0, beyond);
}

/* one wording for a booking that stops; no answer in time. */
{
  const S = req("../shared/slip-book.js");
  ok("locked booking says PIN required", /^PIN required/.test(S.say({ error: "locked" }, 401)));
  ok("daily limit wording", /own daily limit/.test(S.say({ error: "rate_limited", reason: "gate_cap" }, 429)));
  ok("ok answer says nothing", S.say({ ok: true }, 200) === "" && S.say(null, 200) === "");
  const e = S.noAnswer(Object.assign(new Error("aborted"), { name: "AbortError" }));
  ok("no answer in time is named as unknown", /did not answer in time.*not known/.test(e.message), e.message);
}

/* whole-number lines in the learners. */
{
  const { playedLine } = await import("../worker/learn.js");
  ok("whole line moves half a point for the side played",
    playedLine("OVER", 44) === 43.5 && playedLine("UNDER", 44) === 44.5);
  ok("half line and missing line stay as they are",
    playedLine("OVER", 44.5) === 44.5 && playedLine("OVER", null) === null);
}

/* one old page and the learner — the playing version is the
   newest shadow version, else the newest of all. */
{
  const { playingVersion } = await import("../worker/learn.js");
  ok("newest shadow version plays",
    playingVersion([{ src: "live", mv: "v1", at: 9 }, { src: "shadow", mv: "v2", at: 3 }, { src: "shadow", mv: "v3", at: 5 }]) === "v3");
  ok("without shadow the newest plays, empty is empty",
    playingVersion([{ src: "live", mv: "v1", at: 1 }, { src: "live", mv: "v2", at: 2 }]) === "v2" && playingVersion([]) === "");
}

/* a pick keeps its newest line when the game changes its day. */
{
  const { newerPick } = await import("../worker/picks.js");
  ok("settled beats unsettled, deleted beats kept, moved beats unmoved, newer beats older",
    newerPick({ settled: 1, at: 1 }, { at: 9 }) && !newerPick({ at: 9 }, { settled: 1, at: 1 })
    && newerPick({ del: 1, at: 1 }, { at: 9 }) && newerPick({ p: { moved: 2 }, at: 1 }, { p: { moved: 1 }, at: 9 })
    && newerPick({ at: 9 }, { at: 1 }) && !newerPick({ at: 1 }, { at: 9 }));
}

/* a background run that brought nothing ends red. */
{
  const { runFault, endRun } = req("../tools/run-end.js");
  ok("page never ready ends red", endRun({ started: false }, () => {}) === 1 && /never got ready/.test(runFault({ started: false })));
  ok("every game broke ends red", /Every one of 5 games/.test(runFault({ games: 5, errors: 5 })));
  ok("made picks, saved none, ends red", /None of the picks could be saved/.test(runFault({ saves: [{ what: "picks", made: 3, kept: 0 }] })));
  ok("quiet day, dry run and one broken game stay green",
    runFault({ games: 0, errors: 0 }) === "" && runFault({ dry: true, started: false }) === "" && runFault({ games: 5, errors: 1 }) === "");
}

/* the five engines write their tables with the same words. */
{
  const T = req("../shared/table-view.js");
  const why = (s) => T.why({ grade: "A", chance: .7, h2h: "NONE", form: { status: s, text: "Team A 3/3" }, projection: "44", line: "43.5", edge: "+0.5", unit: " pts", required: "edge 1" }).join(" ");
  ok("why box names pass, fail and not enough games",
    /— passed/.test(why("PASS")) && /— failed/.test(why("FAIL")) && /not enough games/.test(why("UNAVAILABLE")), why("UNAVAILABLE"));
  ok("handicap pick is written from the picked team's side",
    /Home/.test(T.hcpPick("home", "Home", "Away", -3.5)) && /Away/.test(T.hcpPick("away", "Home", "Away", -3.5)),
    [T.hcpPick("home", "Home", "Away", -3.5), T.hcpPick("away", "Home", "Away", -3.5)]);
  ok("edge never prints the same number as the need", T.edge(9.499, 9.5) !== "+9.5", T.edge(9.499, 9.5));
}

/* a settled pick shows the score of the game. */
{
  const { scoreOf } = await import("../worker/settle.js");
  const f = { h: { id: "30" }, a: { id: "23" }, hs: 27, as: 20, q: [[7, 3], [10, 7], [3, 7], [7, 3]] };
  ok("full-time score from the picked team's side",
    scoreOf("ft", f, "30") === "27 - 20" && scoreOf("ft", f, "23") === "20 - 27");
  ok("first-half score adds the first two quarters",
    scoreOf("h1", f, "30") === "17 - 10" && scoreOf("h1", f, "23") === "10 - 17");
  ok("a score that is not whole numbers is not shown",
    scoreOf("ft", { ...f, hs: 27.5 }, "30") === undefined);
}

/* / audit issue 97: an invalid as-of cutoff is refused, a
   future one is clamped to now, none means now. */
{
  const legacy = fs.readFileSync(new URL("../worker/legacy.js", import.meta.url), "utf8");
  const m = legacy.match(/const beforeOf = \(url\) => \{[^}]*\};/);
  ok("beforeOf stands in worker/legacy.js", !!m);
  const beforeOf = new Function(m[0] + "; return beforeOf;")();
  const u = (q) => new URL("https://example.invalid/x" + q);
  const now = Date.now();
  ok("date-only and invalid cutoffs are refused",
    beforeOf(u("?before=2026-12-01")) === null && beforeOf(u("?before=abc")) === null && beforeOf(u("?before=-5")) === null);
  ok("future cutoff is clamped to now, past stands, none is now",
    beforeOf(u("?before=" + (now + 86400e3))) <= Date.now() && beforeOf(u("?before=1000")) === 1000
    && Math.abs(beforeOf(u("")) - Date.now()) < 5000);
}

/* / audit issue 293: unknown league trust is not "unpaused".
   Real afLeaguePausedWhy/afLeaguePauseGate/afSavedRowsFor cut out of index.html,
   made-up data, fetch stubbed offline. */
{
  const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const trustSeg = html.slice(html.indexOf("const AF_TRUST_KEY"), html.indexOf("function leagueTrustHtml"));
  const savedSeg = html.slice(html.indexOf("function afNewestSaved"), html.indexOf("function afFinalOf"));
  let fetches = 0;
  const saved = {};
  const cx = vm.createContext({ console, localStorage: { getItem: () => null, setItem: () => {} },
    AF_WORKER_URL: "x", reportSoftFailure: () => {},
    fetch: async () => { fetches++; throw new Error("offline"); },
    AF_ACTIVE_MARKETS: ["ft"], AF_MARKETS: { ft: { label: "Total Points" } },
    AF_MODEL_VERSION: "v-test", AF_SAVED_MAX_AGE_MS: 6 * 3600000,
    afSavedMap: () => saved, afRatings: { games: () => null }, engineRule: { tag: () => "m-test" },
    effectiveEdge: () => 3, afPickText: (mk, side, line) => side + " " + line, afHalfLeg: () => null });
  vm.runInContext(trustSeg + "\n" + savedSeg +
    "\nglobalThis.__={set trust(v){g_afTrust=v},gate:afLeaguePauseGate,savedRows:afSavedRowsFor};", cx);
  const dec = () => ({ p: { pick: "OVER 44.5", grade: "A", reason: "" }, hh: null });
  const lg = { name: "USA - NCAA", key: "ncaaf" };
  let d = cx.__.gate({ league: lg.name }, dec());
  ok("trust not loaded: pick held as NO PLAY shadow, held pick kept, load kicked",
    d.p.pick === "NO PLAY" && d.p.blockedPick === "OVER 44.5" && /TRUST NOT LOADED/.test(d.p.reason) && fetches >= 1, d.p);
  cx.__.trust = { leagues: { [lg.name]: { state: "paused", wins: 2, plays: 20, hit: .1, be: .55, score: -9, sincePlays: 0, sinceScore: 0 } } };
  d = cx.__.gate({ league: lg.name }, dec());
  { const x = dec(); x.p.reason = "71% to win."; const y = cx.__.gate({ league: lg.name }, x).p.reason; ok("a paused league says so first, and the chance of the held pick stays behind it", /^LEAGUE PAUSED/.test(y) && y.endsWith(" 71% to win.") && !/undefined| $/.test(d.p.reason), [y, d.p.reason]); }
  ok("trust loaded, league paused: NO PLAY, held pick kept",
    d.p.pick === "NO PLAY" && d.p.blockedPick === "OVER 44.5" && /LEAGUE PAUSED/.test(d.p.reason), d.p);
  cx.__.trust = { leagues: {} };
  d = cx.__.gate({ league: lg.name }, dec());
  ok("trust loaded, league not paused: pick stands", d.p.pick === "OVER 44.5", d.p);
  /* saved rows: a real pick is not reused while trust is unknown, a held
     NO PLAY is reused while unknown, and once trust loads unpaused the held
     row is refused so the match is predicted again (recovery). */
  const f = { eventId: "sr:match:77", start: Date.now() + 9e6 };
  const lines = { ft: { line: 44.5, overBook: {}, underBook: {}, ladder: [] } };
  const put = (pick, why) => { saved["sr:match:77|ft"] = { id: "sr:match:77", mk: "ft", t: f.start, line: 44.5, edge: 3, need: 3, thr: 3, proj: 50, mode: "m-test", mv: "v-test", at: Date.now(), fin: { pick, grade: pick ? "B" : "", side: "OVER", line: 44.5, edge: 3, p: 0.6, push: 0, why } }; };
  cx.__.trust = null;
  put(true, "");
  ok("saved real pick not reused while trust unknown", cx.__.savedRows(f, lines, lg) === null);
  put(false, "LEAGUE TRUST NOT LOADED YET: held");
  const held = cx.__.savedRows(f, lines, lg);
  ok("saved held NO PLAY reused while trust unknown",
    !!held && held.length === 1 && held[0].pick === "NO PLAY", held);
  cx.__.trust = { leagues: {} };
  ok("held row refused once trust loads unpaused (re-predict)",
    cx.__.savedRows(f, lines, lg) === null);
}

console.log("locked behaviour: " + pass + " passed, " + fail + " failed");
if (fail) process.exit(1);
