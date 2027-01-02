/* Split part 2 of 3 of worker/push.js (maximum-split pilot; behaviour unchanged). */
import { PUSH_HOSTS, PUSH_MAX_SUBS, pushB64u, pushBucket, pushChange, pushKeysUsable, pushLoad, pushSendOne, pushUnb64u, pushVapid } from "./push-01.js";
export async function pushSendAll(env, st, cfg, msg, settled, skip) {
  const subs = Array.isArray(st.subs) ? st.subs : []; if (!subs.length) return { sent: 0, subs: 0 };
  const vapid = await pushVapid(env, st); const res = [], codes = new Map();
  for (const s of subs) {
    if (settled && s.off) continue;
    if (skip && skip.has(s.endpoint)) continue;
    let code = 0; try { code = await pushSendOne(s, msg, vapid, cfg.subject); } catch (e) { code = await pushKeysUsable(s) ? -1 : -2; }
    res.push(code); codes.set(s.endpoint, code);
  }
  if (!res.length) return { sent: 0, subs: subs.length }; /* every phone has this kind switched off: nothing was sent, so nothing is written down */
  const gone = (s) => codes.get(s.endpoint) === 404 || codes.get(s.endpoint) === 410 || codes.get(s.endpoint) === -2;
  try { await pushChange(env, (x) => {
    x.gone = (x.subs || []).filter(gone).map((s) => ({ endpoint: s.endpoint, auth: s.keys && s.keys.auth, off: !!s.off, at: Date.now() })).concat(x.gone || []).slice(0, 12); x.subs = (x.subs || []).filter((s) => !gone(s)).map((s) => codes.has(s.endpoint) ? Object.assign(s, { lastCode: codes.get(s.endpoint), lastAt: Date.now() }) : s); x.sentAt = Date.now();
    x.log = [{ at: Date.now(), title: String(msg.title || "").slice(0, 80), codes: res }].concat(Array.isArray(x.log) ? x.log : []).slice(0, 20);
  }); } catch (_log) { /* the messages are out, so the true number goes back even if the diary could not be written */ }
  return { sent: res.filter((c) => c >= 200 && c < 300).length, subs: subs.length, codes: res, by: codes };
}
export const PUSH_ICON = { win: "✅", loss: "❌", push: "➖", void: "⚪", final: "🏁", off: "⏸" };
export function pushSettledMessage(cfg, items) {
  items = (items || []).filter(Boolean); if (!items.length) return null;
  const line = (x) => (PUSH_ICON[x.st] || "") + " " + (x.pk || "pick") + (x.mt ? " · " + x.mt : "") + (x.sc ? " (" + x.sc + ")" : "");
  if (items.length === 1) {
    const x = items[0], word = { win: "WIN", loss: "LOSS", push: "PUSH", void: "VOID", final: "FINAL", off: "NOT PLAYED" }[x.st] || "";
    return { title: cfg.name + " · " + (PUSH_ICON[x.st] || "") + " " + word + " · " + (x.pk || ""), body: (x.mt || "") + (x.sc ? " · " + x.sc : ""), tag: cfg.engine + "-settled-" + new Date().toISOString().slice(0, 10) }; /* own sport name first: under another sport's app the phone still shows whose pick this is; one tag a day, so a new batch replaces the old instead of stacking */
  }
  const c = (k) => items.filter((x) => x.st === k).length;
  const parts = [["win", "✅"], ["loss", "❌"], ["push", "➖"], ["void", "⚪"], ["final", "🏁"], ["off", "⏸"]].filter(([k]) => c(k)).map(([k, ic]) => c(k) + " " + ic);
  const shown = items.slice(0, 5).map(line); if (items.length > 5) shown.push("… and " + (items.length - 5) + " more in Tracked Picks");
  return { title: cfg.name + " · " + items.length + " settled: " + parts.join(" "), body: shown.join("\n"), tag: cfg.engine + "-settled-" + new Date().toISOString().slice(0, 10) };
}
/* Design (as in the owner's VCF app): a message is written down before it goes out, and it stays there until every phone has it: tried again after 1, 4, 16 and 64 minutes and then every two hours, for twelve hours.
   Each phone gets it once. A message that found no phone waits for one in the same time */
export const PUSH_KEEP_MS = 12 * 36e5, PUSH_OUT_MAX = 20, PUSH_BATCH_MS = 10 * 6e4;
/* Batch, do not flood: the first settled batch goes at once; more picks settling inside ten minutes join one
   queued message instead of ringing again and again. A pick already told (same id) is never told twice. */
export async function pushSettled(env, cfg, items) {
  try {
    items = (items || []).filter(Boolean); if (!items.length) return null; const now = Date.now();
    let plan = null;
    await pushChange(env, (x) => {
      const told = new Set((x.toldIds || []).map((t) => t.id)), fresh = [], seen = new Set();
      items.forEach((it) => { if (it.id && (told.has(it.id) || seen.has(it.id))) return; if (it.id) seen.add(it.id); fresh.push(it); });
      if (!fresh.length) { plan = { deduped: items.length }; return; }
      x.toldIds = (x.toldIds || []).concat(fresh.filter((it) => it.id).map((it) => ({ id: it.id, at: now }))).slice(-400);
      const queued = x.out.find((m) => m.kind === "settled" && m.wait && !m.had.length);
      if (queued) { queued.items = (queued.items || []).concat(fresh); queued.msg = pushSettledMessage(cfg, queued.items); plan = queued.next <= now ? { send: queued.id, items: fresh.length } : { queued: queued.id, items: fresh.length }; return; }
      const last = Number(x.settledAt) || 0, wait = last && now - last < PUSH_BATCH_MS ? last + PUSH_BATCH_MS : 0;
      const id = now.toString(36) + Math.random().toString(36).slice(2, 8);
      x.out = x.out.concat({ id, kind: "settled", wait: !!wait, items: fresh, at: now, next: wait || now + 6e4, n: 0, had: [], msg: pushSettledMessage(cfg, fresh) }).slice(-PUSH_OUT_MAX);
      if (!wait) x.settledAt = now;
      plan = wait ? { queued: id, items: fresh.length, at: wait } : { send: id, items: fresh.length };
    });
    if (plan && plan.send) return Object.assign(await pushOut(env, cfg, plan.send) || {}, plan);
    return plan;
  } catch (e) { return { error: String(e && e.message || e) }; }
}
/* League pause/reopen, with hysteresis: a change is only announced after it is still true at a later pass
   at least two hours on, so a league flapping paused/reopened rings nobody; what survives is told once,
   all leagues of a pass in one message, and at most one such message in six hours. The pause itself is
   unchanged: this only governs the telling. First sight is a silent baseline, never a flood. */
export const PUSH_TRUST_CONFIRM_MS = 2 * 36e5, PUSH_TRUST_GAP_MS = 6 * 36e5;
export function pushTrustMessage(cfg, rows) {
  const paused = rows.filter((r) => r.to === "paused"), open = rows.filter((r) => r.to !== "paused");
  const line = (r) => (r.to === "paused" ? "⏸ Paused: " : "▶️ Reopened: ") + r.lg;
  const title = cfg.name + " · " + [paused.length ? paused.length + " league" + (paused.length > 1 ? "s" : "") + " paused" : "", open.length ? open.length + " reopened" : ""].filter(Boolean).join(", ");
  return { title, body: rows.slice(0, 6).map(line).join("\n") + (rows.length > 6 ? "\n… and " + (rows.length - 6) + " more in League trust" : ""), tag: cfg.engine + "-league-trust" };
}
export async function pushTrust(env, cfg, states, now) {
  try {
    now = now || Date.now(); states = states || {}; let plan = null;
    await pushChange(env, (x) => {
      if (!x.trust) { x.trust = { told: Object.assign({}, states), pending: {}, lastAt: 0 }; plan = { baseline: Object.keys(states).length }; return; }
      const t = x.trust; t.told = t.told || {}; t.pending = t.pending || {};
      Object.keys(states).forEach((lg) => {
        const to = states[lg] === "paused" ? "paused" : "open", was = t.told[lg] === "paused" ? "paused" : "open";
        if (to === was) { delete t.pending[lg]; return; }
        if (!t.pending[lg] || t.pending[lg].to !== to) t.pending[lg] = { to, since: now };
      });
      Object.keys(t.pending).forEach((lg) => { if (!(lg in states)) delete t.pending[lg]; });
      const ready = Object.keys(t.pending).filter((lg) => now - t.pending[lg].since >= PUSH_TRUST_CONFIRM_MS).sort().map((lg) => ({ lg, to: t.pending[lg].to }));
      if (!ready.length) { plan = { pending: Object.keys(t.pending).length }; return; }
      if (t.lastAt && now - t.lastAt < PUSH_TRUST_GAP_MS) { plan = { waiting: ready.length }; return; }
      ready.forEach((r) => { t.told[r.lg] = r.to; delete t.pending[r.lg]; }); t.lastAt = now;
      const id = now.toString(36) + Math.random().toString(36).slice(2, 8);
      x.out = x.out.concat({ id, kind: "trust", at: now, next: now + 6e4, n: 0, had: [], msg: pushTrustMessage(cfg, ready) }).slice(-PUSH_OUT_MAX);
      plan = { send: id, told: ready.length };
    });
    if (plan && plan.send) return Object.assign(await pushOut(env, cfg, plan.send) || {}, plan);
    return plan;
  } catch (e) { return { error: String(e && e.message || e) }; }
}
export async function pushOut(env, cfg, id) {
  const st = await pushLoad(env), m = st.out.find((x) => x.id === id); if (!m) return null;
  const left = st.subs.filter((s) => !s.off && m.had.indexOf(s.endpoint) < 0), r = left.length ? await pushSendAll(env, st, cfg, m.msg, true, new Set(m.had)) : null, code = (s) => (r && r.by ? r.by.get(s.endpoint) : 0), got = left.filter((s) => code(s) >= 200 && code(s) < 300).map((s) => s.endpoint), gone = left.filter((s) => [404, 410, -2].includes(code(s))).length;
  const done = st.subs.length > 0 && got.length + gone === left.length && (!left.length || m.had.length + got.length > 0);
  await pushChange(env, (x) => { const o = x.out.find((y) => y.id === id); if (!o) return; if (o.kind === "settled" && got.length) x.settledAt = Date.now(); if (done) { x.out = x.out.filter((y) => y.id !== id); return; } o.had = o.had.concat(got); o.n += 1; o.next = Date.now() + Math.min(72e5, 6e4 * Math.pow(4, o.n - 1)); });
  const said = { sent: got.length, subs: st.subs.length }; if (r) said.codes = r.codes; return said;
}
/* at every tick of the clock: what is still owed */
export async function pushRetry(env, cfg) {
  try {
    if (!pushBucket(env)) return null; const now = Date.now(), st = await pushLoad(env); if (!st.out.some((m) => m.next <= now || now - m.at > PUSH_KEEP_MS)) return null;
    let mine = []; await pushChange(env, (x) => { mine = []; x.out = x.out.filter((m) => now - m.at <= PUSH_KEEP_MS); x.out.forEach((m) => { if (m.next <= now) { m.next = now + 10 * 6e4; delete m.wait; mine.push(m.id); } }); });
    const all = []; for (const id of mine) all.push(await pushOut(env, cfg, id)); return { tried: mine.length, sent: all.reduce((n, r) => n + (r && r.sent || 0), 0) };
  } catch (e) { return { error: String(e && e.message || e) }; }
}
/* the address of a phone and its two keys, checked: { rec } or { error } */
export async function pushCleanSub(s, off) {
  let host = ""; try { const u = new URL(String(s && s.endpoint || "")); host = u.protocol === "https:" && !u.port && !u.username && !u.password && !u.hash ? u.hostname : ""; /* no other door, name or mark in it */ } catch (_e) { host = ""; }
  if (!PUSH_HOSTS.test(host)) return { error: "endpoint_not_a_push_service" }; if (String(s.endpoint).length > 4000) return { error: "endpoint_too_long" }; /* a cut address could never be reached and never be taken off */
  const keys = s.keys || {}; let pk = null, au = null; try { pk = pushUnb64u(keys.p256dh); au = pushUnb64u(keys.auth); if (pk.length !== 65 || au.length !== 16) throw 0; await crypto.subtle.importKey("raw", pk, { name: "ECDH", namedCurve: "P-256" }, false, []); /* a key that is none could never be written to */ } catch (_e) { return { error: "bad_keys" }; }
  return { rec: { endpoint: String(s.endpoint), keys: { p256dh: pushB64u(pk), auth: pushB64u(au) }, at: Date.now(), off: off === true } };
}
/* Design (as in the owner's VCF app): a phone that was given a new address tells it by itself, with the app closed, so without the PIN. It proves with its old address and the secret of it, which only that phone and this server know,
   that it is a phone the owner signed up. Nothing else can be done or read here. A phone whose old address is dead already is remembered for 30 days */
export async function pushRenew(request, url, env) {
  if (url.pathname !== "/push-v1/renew") return null;
  const H = { "Content-Type": "application/json", "Cache-Control": "no-store", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "POST, OPTIONS" }, out = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: H });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: H }); if (request.method !== "POST") return out({ ok: false, error: "method_not_allowed" }, 405); if (!pushBucket(env)) return out({ ok: false, error: "no_store" }, 503);
  let body = null; try { const rd = request.body.getReader(), dec = new TextDecoder(); let t = ""; for (;;) { const c = await rd.read(); if (c.done) break; t += dec.decode(c.value, { stream: true }); if (t.length > 12000) { rd.cancel().catch(() => {}); return out({ ok: false, error: "too_large" }, 413); } } body = JSON.parse(t); } catch (_e) { body = null; }
  const old = body && body.old, no = () => out({ ok: false, error: "unknown_phone" }, 403); if (!old || typeof old.endpoint !== "string" || typeof old.auth !== "string" || !old.auth) return no();
  const c = await pushCleanSub(body.sub, false); if (c.error) return out({ ok: false, error: c.error }, 400);
  const is = (s) => s && s.endpoint === old.endpoint && String(s.keys && s.keys.auth || s.auth || "") === old.auth.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  let st; try { st = await pushLoad(env); } catch (_e) { return out({ ok: false, error: "store_not_readable" }, 503); } if (!st.subs.concat(st.gone).some(is)) return no();
  let done = false; await pushChange(env, (x) => { const was = x.subs.concat(x.gone).find(is); done = !!was; if (!was) return; x.subs = [Object.assign({}, c.rec, { off: !!was.off })].concat(x.subs.filter((s) => !is(s) && s.endpoint !== c.rec.endpoint)).slice(0, PUSH_MAX_SUBS); x.gone = x.gone.filter((s) => !is(s)); });
  return done ? out({ ok: true }) : no();
}
export async function pushRoute(request, url, env, cfg) {
  if (!url.pathname.startsWith("/push-v1/")) return null;
  const H = { "Content-Type": "application/json", "Cache-Control": "no-store", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
  const out = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: H });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: H });
  if (!pushBucket(env)) return out({ ok: false, error: "no_store" }, 503);
  const op = url.pathname.slice("/push-v1/".length);
  let body = {}; if (request.method === "POST") { try { const t = await request.text(); if (new TextEncoder().encode(t).length > 200000) return out({ ok: false, error: "too_large" }, 413); body = t ? JSON.parse(t) : {}; } catch (_e) { return out({ ok: false, error: "bad_json" }, 400); } }
  let st; try { st = await pushLoad(env); } catch (_e) { return out({ ok: false, error: "store_not_readable" }, 503); }
  if (op === "key") { const v = await pushVapid(env, st); return out({ ok: true, key: v.pub }); }
  if (op === "status") return out({ ok: true, subs: (st.subs || []).length, sentAt: st.sentAt || 0, log: (st.log || []).slice(0, 5) });
  if (request.method !== "POST") return out({ ok: false, error: "method_not_allowed" }, 405);
  if (op === "subscribe") {
    const c = await pushCleanSub(body && body.sub, body.settled === false); if (c.error) return out({ ok: false, error: c.error }, 400); const rec = c.rec;
    let full = false; await pushVapid(env, st); st = await pushChange(env, (x) => { const others = (x.subs || []).filter((s) => s.endpoint !== rec.endpoint); full = others.length >= PUSH_MAX_SUBS; if (!full) x.subs = [rec].concat(others); });
    if (full) return out({ ok: false, error: "subscriptions_full", max: PUSH_MAX_SUBS }, 409);
    return out({ ok: true, subs: st.subs.length });
  }
  if (op === "unsubscribe") { const e = String(body && body.endpoint || ""); st = await pushChange(env, (y) => { y.subs = (y.subs || []).filter((x) => x.endpoint !== e); }); return out({ ok: true, subs: st.subs.length }); }
  if (op === "test") { const r = await pushSendAll(env, st, cfg, { title: cfg.name, body: "Notifications are working, even with the app closed.", tag: cfg.engine + "-test" }); return out(Object.assign({ ok: r.sent > 0 }, r)); }
  if (op === "watch") return out({ ok: false, error: "settled_on_worker" }, 400); /* pages from before this engine settled on its own server */
  return out({ ok: false, error: "not_found" }, 404);
}
