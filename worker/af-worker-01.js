/* Split part 1 of 2 of worker/af-worker.js (maximum-split pilot; behaviour unchanged). */
import { createEngineLock } from "./engine-lock.js";
import { pushRoute, pushRenew, pushRetry, pushSettled, pushTrust } from "./push.js";
import { usageRoute, backgroundAllowed } from "./usage.js";
import { hasStore, PREFIX, update } from "./store.js";
import { learnPost, settleLearn, tuneThresholds, thresholdsGet, savedPredictions, leagueTrustPass, leagueTrustGet, leagueRelease } from "./learn.js";
import { picksGet, picksPost, settlePicks, SETTLE_EVERY_MIN } from "./picks.js";
import { legacyRoute, legacyCron } from "./legacy.js";
import { booksLast } from "./books.js";
import { espnCron } from "./espn.js";
import { linesBooks } from "./lines.js";
import { appMirrorRoute } from "./af-worker-02.js";
import { evidenceRoute } from "./evidence-route.js";
/* Design: Every engine is locked by its worker. */
export const TT_LOCK = createEngineLock({ pinVars: ["TT_ENGINE_PIN"], salt: "tt", bucket: (env) => env && env.TT_BUCKET });
export const TT_PUSH_CFG = { engine: "af", name: "🏈 American Football", /* its own name and ball first in every notification, never another sport's */ subject: "https://bitplugceo.github.io/TheBetCeo-American-Football/" };
export { SbGate as TtGate } from "./gate.js";

export const BUILD = "af-worker-v1.0.0";
export const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, X-AF-Admin, X-AF-Key, X-TT-Admin, X-TT-Key, X-Engine-Proxy-Token" };
export const json = (body, status) => new Response(JSON.stringify(body), { status: status || 200, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, CORS) });

/* in a browser only the engines' own pages may read the answers; the public copy of the app stays open to all */
export const OWN_PAGE = /^https:\/\/(([a-z0-9-]+\.)?thebetceo-(basketball|ice-hockey|american-football|tennis|baseball|football)\.pages\.dev|bitplugceo\.github\.io)$|^http:\/\/127\.0\.0\.1(:\d+)?$/; /* 127.0.0.1: the hourly robots open the page on their own machine */
export function ownPagesOnly(request, res) {
  const from = request.headers.get("Origin");
  if (!from || res.headers.get("Access-Control-Allow-Origin") !== "*") return res;
  const own = OWN_PAGE.test(from) || from === new URL(request.url).origin;
  const put = (r) => { if (own) r.headers.set("Access-Control-Allow-Origin", from); else r.headers.delete("Access-Control-Allow-Origin"); r.headers.append("Vary", "Origin"); return r; };
  try { return put(res); } catch (_e) { return put(new Response(res.body, res)); } /* an answer of another server can not be changed itself */
}
export default {
  async fetch(request, env, ctx) { const res = await engine.fetch(request, env, ctx); return new URL(request.url).pathname.startsWith("/app-mirror/") ? res : ownPagesOnly(request, res); },
  scheduled: (event, env, ctx) => engine.scheduled(event, env, ctx),
};
export const CRON_JOBS = { settle: SETTLE_EVERY_MIN * 6e4, learn: 10 * 6e4, trust: 55 * 6e4 };
export function dueJobs(state, at) {
  const s = state || {}, due = {};
  Object.keys(CRON_JOBS).forEach((k) => { due[k] = !(Number(s[k]) > 0) || at - Number(s[k]) >= CRON_JOBS[k]; });
  const d = new Date(at), tuneDay = d.toISOString().slice(0, 10);
  due.tune = (d.getUTCHours() > 2 || d.getUTCHours() === 2 && d.getUTCMinutes() >= 25) && s.tuneDay !== tuneDay; /* nightly, caught up the same day if the 02:25 tick was missed */
  return due;
}
export async function claimDueJobs(env, at) {
  let due = dueJobs(null, at);
  try { await update(env, "cron/due.json", {}, (doc) => { due = dueJobs(doc, at); Object.keys(CRON_JOBS).forEach((k) => { if (due[k]) doc[k] = at; }); if (due.tune) doc.tuneDay = new Date(at).toISOString().slice(0, 10); return doc; }); }
  catch (_e) { /* the claim could not be written: run what is due rather than lose settlement for the day */ }
  return due;
}
export const engine = {
  async fetch(request, env, ctx) {
    { const _mu = new URL(request.url); if (_mu.pathname.startsWith("/app-mirror/")) return await appMirrorRoute(request, _mu, "/TheBetCeo-American-Football/", "/American-Football/"); }
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    try {
      { const u0 = new URL(request.url); const lr = await TT_LOCK.route(request, env, u0); if (lr) return lr;
        const rn = await pushRenew(request, u0, env); if (rn) return rn; /* a phone with a new address: tells it with the app closed, proves itself with its old one */
        const g = await TT_LOCK.gate(request, env, u0); if (g.response) return g.response; request = g.request; }
      const p = new URL(request.url).pathname;
      if (p.startsWith("/evidence/v2/")) { const er = await evidenceRoute(request, env, json); if (er) return er; }
      if (p === "/usage/v1") return usageRoute(env, json);
      if (p === "/health") return json({ ok: true, build: BUILD, sport: "American Football", store: hasStore(env), see: "/af/health" });
      { const _pu = new URL(request.url); const pr = await pushRoute(request, _pu, env, TT_PUSH_CFG); if (pr) return pr; }
      if (p === "/af/ratings") return ratingsRoute(request, env);
      if (p === "/af/league-release") {
        if (!hasStore(env)) return json({ ok: false, error: "no_r2_binding" }, 503);
        if (request.method !== "POST") return json({ ok: false, error: "post_required" }, 405);
        const b = await request.json().catch(() => null);
        const r = await leagueRelease(env, b && b.league, Date.now()); return json(r.body, r.status);
      }
      if (p === "/af/learn" || p === "/af/thresholds" || p === "/af/league-trust" || p === "/af/predictions") {
        if (!hasStore(env)) return json({ ok: false, error: "no_r2_binding" }, 503);
        if (p === "/af/thresholds") return json(await thresholdsGet(env));
        if (p === "/af/predictions") return json(await savedPredictions(env));
        if (p === "/af/league-trust") return json(Object.assign({}, await leagueTrustGet(env), { learnt: await thresholdsGet(env) /* both or none */ }));
        if (request.method !== "POST") return json({ ok: false, error: "post_required" }, 405);
        const r = await learnPost(request, env); return json(r.body, r.status);
      }
      if (p === "/af/picks") {
        if (!hasStore(env)) return json({ ok: false, error: "no_r2_binding" }, 503);
        const r = request.method === "POST" ? await picksPost(request, env) : request.method === "GET" ? await picksGet(request, new URL(request.url), env) : { status: 405, body: { ok: false, error: "method_not_allowed" } };
        return json(r.body, r.status);
      }
      const lr = await legacyRoute(request, env, ctx, BUILD); if (lr) return lr;
      return json({ ok: false, error: "not_found" }, 404);
    } catch (e) { return json({ ok: false, error: "worker_exception", detail: String(e && e.message || e) }, 500); }
  },
  async scheduled(event, env, ctx) {
    /* Design: Bangbet is read (worker/books.js) after everything else of this run */
    const last = booksLast(ctx); ctx = last.ctx;
    const at = (event && event.scheduledTime) || Date.now();
    /* Settlement, learning and notifications run with the app closed, on this clock alone. They are due by
       elapsed time, not by landing on one exact minute: a missed or delayed tick is caught up at the next
       one instead of losing the hour (or the nightly tune). The usage cap rests only the heavy reading
       below; it never stops picks settling, the learner, or a notification already owed. */
    if (hasStore(env)) ctx.waitUntil((async () => {
      const due = await claimDueJobs(env, at);
      const r = await pushRetry(env, TT_PUSH_CFG).catch((e) => ({ error: String(e && e.message || e) })); if (r) console.log("push again", JSON.stringify(r));
      if (due.settle) { try { const s = await settlePicks(env, at), items = s.notify || []; delete s.notify; if (items.length) s.push = await pushSettled(env, TT_PUSH_CFG, items); console.log("settle", JSON.stringify(s)); } catch (e) { console.log("settle failed", String(e && e.message || e)); } }
      if (due.learn) { try { console.log("learn settle", JSON.stringify(await settleLearn(env, at))); } catch (e) { console.log("learn settle failed", String(e && e.message || e)); } }
      if (due.trust) { try { const t = await leagueTrustPass(env, at); t.push = await pushTrust(env, TT_PUSH_CFG, t.states, at); delete t.states; console.log("league trust", JSON.stringify(t)); } catch (e) { console.log("league trust failed", String(e && e.message || e)); } }
      if (due.tune) { try { console.log("learn tune", JSON.stringify(await tuneThresholds(env, at))); } catch (e) { console.log("learn tune failed", String(e && e.message || e)); } }
    })());
    const bg = await backgroundAllowed(env);
    if (!bg.ok) { console.log("background reading paused: account used " + bg.used + " of the " + bg.cap + " background share today (settlement, learning and notifications still ran)"); return; }
    ctx.waitUntil(legacyCron(env, at, espnCron, null).then((r) => console.log("cron", JSON.stringify(r).slice(0, 600))).catch((e) => console.log("cron failed", String(e && e.message || e))));
    try { /* the line recorder puts away what they answer */ last.run(env.TT_BUCKET, at, (got) => linesBooks(env.TT_BUCKET, got, at)); } catch (_b) {}
  },
};

/* Design: The numbers of the coming games, with both teams' last games and meetings (tools/ratings-job.mjs writes the file every day). It goes out as it is stored, so it costs no computing time. */
export async function ratingsRoute(request, env) {
  if (request.method !== "GET") return json({ ok: false, error: "method_not_allowed" }, 405);
  /* ?brain=1: how far the private brain is with its own test, totals only */
  if (new URL(request.url).searchParams.get("brain") === "1") { const b = hasStore(env) ? await env.TT_BUCKET.get("brain/v1/football/status.json") : null; return b ? new Response(b.body, { headers: Object.assign({}, CORS, { "Content-Type": "application/json", "Cache-Control": "private, max-age=300" }) }) : json({ ok: false, error: "no_status_yet" }, 404); }
  /* ?players=1: what the missing players of the coming games are worth, made every hour (tools/players-job.mjs) */
  if (new URL(request.url).searchParams.get("players") === "1") { const p = hasStore(env) ? await env.TT_BUCKET.get("af/v1/players-play.json.gz") : null; return p ? new Response(p.body.pipeThrough(new DecompressionStream("gzip")), { headers: Object.assign({}, CORS, { "Content-Type": "application/json", "Cache-Control": "private, max-age=600" }) }) : json({ ok: false, error: "no_absences_yet" }, 404); }
  const o = hasStore(env) ? await env.TT_BUCKET.get(PREFIX + "seasons/next.json.gz") : null; if (!o) return json({ ok: false, error: "no_ratings_yet" }, 404);
  const plain = new URL(request.url).searchParams.get("plain") === "1";
  return new Response(plain ? o.body.pipeThrough(new DecompressionStream("gzip")) : o.body, { headers: Object.assign({}, CORS, { "Content-Type": plain ? "application/json" : "application/gzip", "Cache-Control": "private, max-age=3600" }) });
}
/* Design: The page is also served by this worker, so the Home Screen app updates without a VPN. */
export const APP_MIRROR_ORIGIN = "https://bitplugceo.github.io";
export const APP_MIRROR_TYPES = { html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", json: "application/json", webmanifest: "application/manifest+json", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", svg: "image/svg+xml", css: "text/css; charset=utf-8" };
