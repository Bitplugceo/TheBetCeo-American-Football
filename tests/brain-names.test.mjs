/* What the private brain takes from this repository has to stay here: its code can not be seen from here, so a deleted name only shows as a red run every hour. Run: node tests/brain-names.test.mjs */
import { findGame } from "../tools/lines-names.mjs";
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + (x === undefined ? "" : " " + JSON.stringify(x).slice(0, 400))); } };
for (const [file, names] of Object.entries({ "../tools/r2-store.mjs": ["openStore"], "../tools/season-store.mjs": ["SEASONS", "AF_LEAGUES"], "../tools/ratings-core.mjs": ["prepare", "follow"], "../tools/lines-core.mjs": ["look"], "../tools/lines-names.mjs": ["findGame"], "../worker/lines-sport.js": ["PREFIX"] })) {
  const m = await import(file); for (const n of names) ok(file + " still gives " + n, m[n] !== undefined); }
const T = Date.UTC(2027, 0, 3, 18), H = 3600e3, game = (id, h, a, t = T) => ({ id, t, h, a, hn: [h], an: [a] }), ask = (h, a, t = T) => ({ h, a, t }), giants = game("1", "New York Giants", "Dallas Cowboys"), jets = game("2", "New York Jets", "Buffalo Bills"), pool = [giants, jets];
{ const r = findGame(pool, ask("New York Giants", "Dallas Cowboys")); ok("the same names: the game is found", r && r.g === giants && r.swapped === false, r); }
{ const r = findGame(pool, ask("Dallas Cowboys", "New York Giants")); ok("home and away the other way round is told", r && r.g === giants && r.swapped === true, r); }
{ const r = findGame(pool, { h: "NY Giants", a: "Dallas", hk: "1a2b3c-new-york-giants", ak: "1a2b3d-dallas-cowboys", t: T + H }); ok("the name in the key counts too, an hour later", r && r.g === giants, r); }
ok("a city alone is no team", findGame(pool, ask("New York", "Dallas")) === null); ok("another game is not taken", findGame(pool, ask("Chicago Bears", "Detroit Lions")) === null);
ok("one team that fits is not enough", findGame(pool, ask("New York Giants", "Buffalo Bills")) === null); ok("four hours apart is another game", findGame(pool, ask("New York Giants", "Dallas Cowboys", T + 4 * H)) === null);
ok("two games that fit as well: none is taken", findGame([giants, game("3", "New York Giants", "Dallas Cowboys", T + H / 2)], ask("New York Giants", "Dallas Cowboys")) === null); ok("no games: none", findGame([], ask("A B", "C D")) === null);
{ const r = findGame([giants], ask("Cowboys", "Giants"), true); ok("the only game of a known number is taken, with its sides", r && r.g === giants && r.swapped === true, r); }
console.log("brain names tests: " + pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
