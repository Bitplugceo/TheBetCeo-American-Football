/* Design: For the log of the line history: how SportyBet's list of games is doing. */
import { PREFIX } from "../worker/store.js"; import { normTeam } from "../worker/espn.js";
/* when SportyBet last answered the Worker: times and counts only */
export async function sportyHealth(store, now) {
  const s = (await store.json(PREFIX + "sb/state.json")) || {}, p = (await store.json(PREFIX + "sb/snapshot.json")) || {}, jobs = s.jobs || [], ok = jobs.filter((x) => x.res && x.res.ok), ago = (t) => (Number(t) > 0 ? Math.round((now - t) / 60e3) + " min ago" : "never");
  return "SportyBet list: asked " + ago(jobs[0] && jobs[0].at) + ", last answer " + ago(ok[0] && ok[0].at) + ", " + Object.values(p.pages || {}).reduce((n, x) => n + (x.events || []).length, 0) + " games on " + (p.nPages || 0) + " pages; last error " + ((jobs.find((x) => !(x.res && x.res.ok)) || { res: {} }).res.error || "none") + "; answered " + ok.length + " of its last " + jobs.length + " reads.";
}
/* The private brain (outside this repository) takes findGame from here: which of its games is this one? Both teams have to fit by name, the start within three hours, and no second game may fit nearly as well. It was
   deleted by mistake on 30 Dec 2026 and the brain stood still every hour until it came back; tests/brain-names.test.mjs names everything the brain takes. */
const TOL_MS = 3 * 3600e3, words = (list) => { const all = [...new Set(list.map(normTeam).filter(Boolean))]; return all.filter((x) => !all.some((y) => y !== x && y.startsWith(x + " "))); }; /* "new york" beside "new york giants" does not count */
const like = (a, b) => {
  if (a === b) return 1; const A = a.split(" "), B = b.split(" "), n = A.filter((w) => B.includes(w)).length; if (!n) return 0; const least = Math.min(A.length, B.length), cover = n / least;
  const s = Math.min(0.95, n / (A.length + B.length) + 0.5 * cover - (cover === 1 ? 0 : 0.15)); return least === 1 ? Math.min(s, 0.59) : s; /* one shared word alone, a city, is not enough */
};
const alike = (mine, his) => { let best = 0; for (const x of words(mine)) for (const y of words(his)) best = Math.max(best, like(x, y)); return best; };
export function findGame(pool, g, sure) {
  const key = (k) => String(k || "").replace(/^[0-9a-f]{3,8}-/, "").replace(/-/g, " "), H = [g.h, key(g.hk)], A = [g.a, key(g.ak)], names = (n, one) => [(n && n[0]) || one, (n && n[1]) || one];
  const fit = pool.map((x) => { const h = names(x.hn, x.h), a = names(x.an, x.a), straight = Math.min(alike(H, h), alike(A, a)), crossed = Math.min(alike(H, a), alike(A, h)); return { g: x, swapped: crossed > straight, top: Math.max(straight, crossed), off: Math.abs(x.t - g.t) }; });
  if (sure && fit.length === 1) return { g: fit[0].g, swapped: fit[0].swapped };
  const c = fit.filter((x) => x.off <= TOL_MS && x.top >= 0.6).map((x) => Object.assign(x, { score: x.top - x.off / 36e6 })).sort((x, y) => y.score - x.score);
  return !c.length || c.length > 1 && c[0].score - c[1].score < 0.2 ? null : { g: c[0].g, swapped: c[0].swapped };
}
