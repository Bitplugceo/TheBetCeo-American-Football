/* LOCKED NOTE #42 (LOCKED #42): chosen by the owner, see LOCKED-NOTES.md. */
/* LOCKED #50: Bangbet alone is read for lines; odds identify open/main lines transiently and are never stored. Games soonest first, a refusal is respected, nothing old is handed out, after all other timer work.
   Made-up games only. The markets come from worker/books-sport.js, so the same text stands in the engines that have this reader. */
import fs from "node:fs"; import * as K from "../worker/books.js"; import * as N from "../worker/books-sport.js";
import { readSplit } from "../tools/split-text.mjs";
let pass = 0, fail = 0; const ok = (n, c, d) => { if (c) pass++; else { fail++; console.log("FAIL " + n + (d !== undefined ? " | " + JSON.stringify(d).slice(0, 500) : "")); } };
const T0 = Date.UTC(2026, 11, 30, 18), M = 60e3, H = 36e5, ID = Object.keys(N.MARKETS);
/* one market as Bangbet writes it, with prices 1.8, 1.9, 2 ... */
const mk = (id, l, q, more) => { const [ids, ln, part] = N.MARKETS[id]; return Object.assign({ id, specifiers: (ln ? ln + "=" + l + "&" : "") + (part ? part + "=" + q + "&" : ""), active: true, outcomes: ids.map((o, i) => ({ id: o, odds: 1.8 + i / 10, active: true })).reverse() }, more); };
const bang = (id, list) => ({ data: { id: "sr:match:" + id, betradarId: "sr:match:" + id, marketList: [{ markets: list }] } }), key = (id, l, q) => id + (N.MARKETS[id][2] ? ":" + q : "") + "|" + (N.MARKETS[id][1] ? l : "");
{ 
  const p = K.bangbetLines(bang(7, ID.map((id) => mk(id, 2.5, 1))));
  ok("Bangbet: every market's line is read, main marked, no odds kept", ID.every((id) => p[key(id, 2.5, 1)] === 1) && Object.keys(p).length === ID.length && !/1\.8/.test(JSON.stringify(p)), p);
  const lined = ID.filter((id) => N.MARKETS[id][1]), id = lined[0], shut = mk(id, 3.5, 1), one = mk(id, 4.5, 1), odd = mk(id, 5.5, 1), other = mk(id, 6.5, 1); shut.active = false; one.outcomes[0].active = false; odd.outcomes[0].odds = 1; other.specifiers += "variant=x&";
  const shutBox = {}; ok("a closed market, a closed side, odds of 1, another condition, no line: no open line", !Object.keys(K.bangbetLines(bang(7, [shut, one, odd, other, mk(id, "", 1), { id: "999999", active: true, specifiers: "", outcomes: [] }]), shutBox)).length);
  ok("broken answers give nothing and never throw", [null, {}, { data: null }, { data: [] }, { data: { marketList: [null, 3, { outcomes: null }] } }].every((x) => !Object.keys(K.bangbetLines(x)).length));
  ok("no second bookmaker reader exists", K.superbetPrices === undefined && K.shadowPrice === undefined && K.shadowPrices === undefined && Object.keys(K.BOOKS).join() === "bangbet");
}
const store = () => { const m = new Map(); return { m, B: { get: async (k) => (m.has(k) ? { text: async () => m.get(k) } : null), put: async (k, v) => { m.set(k, String(v)); }, delete: async (k) => { for (const x of [].concat(k)) m.delete(x); } } }; };
const listOf = (games, total) => ({ data: { total: total || games.length, data: [{ matchVoList: games.map(([id, at, l]) => ({ id: "sr:match:" + id, betradarId: "sr:match:" + id, scheduledTime: at, homeTeamName: "H" + id, awayTeamName: "A" + id, tournamentName: l || "Some league" })) }] } });
const full = ID.flatMap((id) => (N.MARKETS[id][2] ? [1, 2] : [1]).map((q) => mk(id, 2.5, q))), firstLine = key(ID[0], 2.5, 1);
const web = (games, over = {}) => { const calls = []; return { calls, fetch: async (url, init) => { calls.push([url, init && init.body ? JSON.parse(init.body) : null]); const r = over.any ? over.any(url, init) : null; if (r) return r; const j = (x) => ({ status: 200, text: async () => JSON.stringify(x) });
  if (url === K.BOOKS.bangbet.list) return j(listOf(games)); if (url === K.BOOKS.bangbet.event) return j(bang(JSON.parse(init.body).matchId.split(":")[2], full)); return j({ data: [] }); } }; };
const games = [[1, T0 + 5 * H], [2, T0 + 30 * M], [3, T0 + 2 * H], [4, T0 + 1 * H], [8, T0 + 60 * H], [9, T0 + H, "Simulated Reality League"], [10, T0 - H]], asked = (w, from = 0) => w.calls.slice(from).filter((c) => c[0] === K.BOOKS.bangbet.event).map((c) => c[1].matchId.split(":")[2]).join();
{
  const { m, B } = store(), env = { BRAIN_BUCKET: B }, w = web(games); await K.booksTick(env, w, T0);
  ok("first run: the list, then the soonest games first; no started game, no simulated one, none that is days away", asked(w) === "2,4,3,1" && w.calls[0][0] === K.BOOKS.bangbet.list && w.calls[0][1].sportId === "sr:sport:" + N.SPORT, w.calls);
  let n = w.calls.length; await K.booksTick(env, w, T0 + 5 * M); ok("5 minutes later nothing is new", asked(w, n) === ""); n = w.calls.length; await K.booksTick(env, w, T0 + 26 * M); ok("after 25 minutes the games close to the start are read again", asked(w, n) === "2,4", w.calls.slice(n));
  const r = await K.booksRead(env, "sr:match:4", T0 + 40 * M); ok("the kept lines come back with bookmaker and time, no odds", r.length === 1 && r[0].book === "bangbet" && r[0].at === T0 + 26 * M && r[0].lines[firstLine] === 1 && !("p" in r[0]) && !/1\.8/.test(JSON.stringify(r[0])), r);
  ok("lines older than 90 minutes, of a started game or of an unknown one are never handed out", !(await K.booksRead(env, 1, T0 + 91 * M)).length && (await K.booksRead(env, 1, T0 + 89 * M)).length === 1 && !(await K.booksRead(env, 4, T0 + H + M)).length && !(await K.booksRead(env, 99, T0)).length && !(await K.booksRead(env, "x/../y", T0)).length);
  const h = K.booksHealth(JSON.parse(m.get(K.BOOKS_PREFIX + "meta.json")), T0 + 26 * M).join("\n"); ok("the hourly report counts and shows no odds", /bangbet: last answer 0 min ago/.test(h) && !/1\.8/.test(h) && K.booksHealth(null, T0).length === Object.keys(K.BOOKS).length, h);
  await K.booksTick(env, web(games.filter((g) => g[0] !== 2)), T0 + 5 * H - M); ok("a game that is long over is thrown away", !m.has(K.BOOKS_PREFIX + "bangbet/2.json") && m.has(K.BOOKS_PREFIX + "bangbet/3.json"), [...m.keys()]);
}
for (const [name, status, wait] of [["429", 429, 15 * M], ["403", 403, 6 * H]]) {
  const { m, B } = store(), env = { BRAIN_BUCKET: B }, w = web(games, { any: (u) => (u.includes("bangbet") ? { status, text: async () => "no" } : null) }), c = () => w.calls.filter((x) => x[0].includes("bangbet")).length; await K.booksTick(env, w, T0);
  ok("refused with " + name + ": one request, then a long wait", c() === 1 && JSON.parse(m.get(K.BOOKS_PREFIX + "meta.json")).bangbet.pausedUntil === T0 + wait); await K.booksTick(env, w, T0 + wait - M); const still = c(); await K.booksTick(env, w, T0 + wait + M); ok("nothing is asked during the wait, one request after it (" + name + ")", still === 1 && c() === 2, [still, c()]);
}
{
  const { m, B } = store(), env = { BRAIN_BUCKET: B }, big = Array.from({ length: 640 }, (_x, i) => [2000 + i, T0 + 2 * H + i * M]), pages = []; let list = big;
  const w = web(big, { any: (u, i) => { if (u !== K.BOOKS.bangbet.list) return null; const q = JSON.parse(i.body).pageNo; pages.push(q); return { status: 200, text: async () => JSON.stringify(listOf(list.slice((q - 1) * 300, q * 300), list.length)) }; } });
  for (let t = 0; t < 40; t += 5) await K.booksTick(env, w, T0 + t * M); const g = () => Object.keys(JSON.parse(m.get(K.BOOKS_PREFIX + "meta.json")).bangbet.games).length, bangs = w.calls.filter((c) => c[0].includes("bangbet")).length;
  ok("a list of more than 300 games is read page by page, then rests", pages.join() === "1,2,3" && g() === 640, [pages, g()]); ok("never more than a few games in a run", bangs <= 8 * N.PER_RUN + 3, bangs); list = big.slice(0, 100); await K.booksTick(env, w, T0 + 41 * M); ok("games that are no longer listed go", g() === 100, g());
}
{
  const w = web(games); let threw = false; try { await K.booksTick({ BRAIN_BUCKET: { get: async () => { throw new Error("storage"); } } }, w, T0); } catch (_e) { threw = true; } ok("a memory that can not be read: nobody is asked", threw && !w.calls.length);
  const { m, B } = store(), w2 = web(games, { any: (u) => (u === K.BOOKS.bangbet.event ? { status: 200, text: async () => JSON.stringify(bang(555, full)) } : null) }); await K.booksTick({ BRAIN_BUCKET: B }, w2, T0); ok("an answer about another game is not kept", ![...m.keys()].some((k) => k.includes("/bangbet/")), [...m.keys()]);
}
{ /* an old kept copy with odds is read as lines only, odds dropped */
  const { m, B } = store(); m.set(K.BOOKS_PREFIX + "bangbet/7.json", JSON.stringify({ v: 1, book: "bangbet", id: "7", at: T0 - 10 * M, start: T0 + H, home: "Red Lions", away: "Blue Tigers", p: { "225|44.5": [1.8, 2.05], "225|45.5": [1.95, 1.85] } }));
  const r = await K.booksRead({ BRAIN_BUCKET: B }, 7, T0);
  ok("old copy: lines with main mark, no odds handed on", r.length === 1 && r[0].lines["225|45.5"] === 1 && r[0].lines["225|44.5"] === 0 && !/1\.8|2\.05/.test(JSON.stringify(r[0])), r);
}
{ /* the timer: everything else first */
  const { B } = store(), order = [], all = [], real = { waitUntil: (p) => all.push(p) }, last = K.booksLast(real, async (u) => { order.push("book"); return { status: 503, text: async () => "" }; });
  last.ctx.waitUntil(new Promise((f) => setTimeout(() => { order.push("lines"); f(); }, 20))); last.ctx.waitUntil(Promise.reject(new Error("a part that fails"))); last.run(B, T0); await Promise.all(all); ok("the other work is done first, and a part of it that fails stops nothing", order[0] === "lines" && order.includes("book"), order);
  const src = readSplit("worker/af-worker.js"), a = src.indexOf("async scheduled("), b = src.slice(a, src.indexOf("\n};", a) < 0 ? undefined : src.indexOf("\n};", a)); ok("the timer of this engine calls it", /booksLast\(ctx\)/.test(b) && /last\.run\(env\.[A-Z_]+, /.test(b), b.slice(0, 200));
}
console.log(`bangbet reader tests: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
