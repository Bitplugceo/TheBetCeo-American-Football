/* Split part 3 of 3 of worker/learn.js (maximum-split pilot; behaviour unchanged). */
import { configLab, ruleName } from "./config-lab.js";
import { evaluateLeagues, LEAGUE_TRUST_RULES } from "./league-trust.js";
import { getJson, putJson, update, list, del } from "./store.js";
import { DAY, dayOf, key } from "./learn-01.js";
import { LAB_NAME, oneEach, playingVersion } from "./learn-02.js";
export function labRows(all) { return all.filter((r) => LAB_NAME[r.mk] && r.shut !== true && r.use !== false && (r.status === "win" || r.status === "loss") && (r.fin ? r.fin.pick === true : r.play === true)).map((r) => ({ win: r.status === "win", set: { "Rule of the engine": ruleName(r.mode), "Formula": r.mv, ["Minimum edge, " + r.lg + ", " + LAB_NAME[r.mk]]: r.thr } })); }
export async function leagueTrustPass(env, now) {
  now = now || Date.now();
  const rows = [], all = [];
  for (let i = 0; i <= LEAGUE_TRUST_RULES.WINDOW_DAYS; i++) { const doc = (await getJson(env, key(dayOf(now - i * DAY)), null)).value; Object.values(doc && doc.rows || {}).forEach((r) => all.push(r)); }
  oneEach(all);
  /* Design: only the formula that plays now is judged, and only its markets that may play. A new version starts with a clean record; a pause belongs to the version that earned it. */
  const mv = playingVersion(all, now);
  all.forEach((r) => { if ((r.mv || "") !== mv || r.shut === true || r.use === false || (r.status !== "win" && r.status !== "loss")) return;
    rows.push({ lg: r.lg, t: r.t, win: r.status === "win", play: Math.abs(Number(r.edge)) >= Number(r.need) - 1e-9 }); });
  const kept = await getJson(env, "learn/league-trust.json", null); if (kept.unreadable) throw new Error("store_corrupt:learn/league-trust.json"); /* a pause is not forgotten because its file can not be read */
  let prev = kept.value;
  if (prev && mv && prev.mv !== mv) prev = { leagues: {}, log: Object.keys(prev.leagues || {}).filter((lg) => ["paused", "probation"].includes(prev.leagues[lg].state)).map((lg) => ({ at: now, lg, from: prev.leagues[lg].state, to: "new", why: "new formula: the record starts again" })).concat(prev.log || []) };
  const next = Object.assign(evaluateLeagues(rows, prev, now), { mv: mv || prev && prev.mv || "", config: configLab(labRows(all)) });
  await putJson(env, "learn/league-trust.json", next);
  return { rows: rows.length, counts: next.counts, changes: next.log.filter((x) => x.at === now).length, states: Object.fromEntries(Object.entries(next.leagues).map(([lg, l]) => [lg, l.state])) };
}
/* LOCKED NOTE #54: manual Release (owner, 2 Jan 2027). Diana can reopen a
   paused league herself: it reopens at once and starts fresh (releasedAt),
   shadow learning continues, and auto-pause can pause it again on new
   evidence only. American football pauses leagues, not single markets. */
export async function leagueRelease(env, league, now) {
  now = now || Date.now();
  const lg = String(league || "").trim();
  if (!lg || lg.length > 80) return { status: 400, body: { ok: false, error: "league_required" } };
  let out = null;
  await update(env, "learn/league-trust.json", { leagues: {}, log: [] }, (doc) => {
    doc = doc && typeof doc === "object" ? doc : { leagues: {}, log: [] };
    doc.leagues = doc.leagues && typeof doc.leagues === "object" ? doc.leagues : {};
    const was = doc.leagues[lg];
    if (!was || (was.state !== "paused" && was.state !== "probation")) { out = { status: 409, body: { ok: false, error: "not_paused", league: lg } }; return doc; }
    doc.leagues[lg] = Object.assign({}, was, { state: "ok", since: 0, releasedAt: now, sincePlays: null, sinceScore: null });
    doc.log = [{ at: now, lg, from: was.state, to: "ok", why: "manual Release by the owner: league reopened, fresh start" }].concat(Array.isArray(doc.log) ? doc.log : []).slice(0, LEAGUE_TRUST_RULES.LOG_KEEP);
    doc.at = now;
    out = { status: 200, body: { ok: true, league: lg, state: "ok", releasedAt: now } };
    return doc;
  });
  return out || { status: 500, body: { ok: false, error: "release_failed" } };
}
export async function leagueTrustGet(env) {
  const got = await getJson(env, "learn/league-trust.json", null), d = got.value; if (got.unreadable) return { ok: false, error: "store_corrupt" };
  return d ? Object.assign({ ok: true }, d) : { ok: true, at: 0, leagues: {}, log: [], counts: {}, rules: LEAGUE_TRUST_RULES, note: "first check runs within the hour" };
}
