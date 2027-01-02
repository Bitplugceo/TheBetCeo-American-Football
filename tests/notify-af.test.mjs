/* American football notifications only: own name, no flood, pause/reopen hysteresis, offline, cron catch-up.
   Made-up phones and storage; nothing leaves this machine. node tests/notify-af.test.mjs */
import fs from "fs"; import crypto from "crypto";
let pass = 0, fail = 0; const ok = (c, n, x) => { if (c) pass++; else { fail++; console.log("  FAIL " + n + (x === undefined ? "" : " — " + JSON.stringify(x))); } };
const { pushSettled, pushSettledMessage, pushTrust, pushRetry } = await import("../worker/push.js");
const { dueJobs, TT_PUSH_CFG } = await import("../worker/af-worker.js");
const cfg = TT_PUSH_CFG, H = 36e5;
ok(cfg.name === "🏈 American Football", "the worker tells under its own name and ball", cfg.name);
const one = pushSettledMessage(cfg, [{ st: "win", pk: "Over 44.5", mt: "A vs B", sc: "actual 51" }]);
ok(one.title.startsWith("🏈 American Football · ✅ WIN") && /^af-settled-\d{4}-\d{2}-\d{2}$/.test(one.tag), "one settled pick: own name first, one tag for the day (replaces, never stacks)", one);
const many = pushSettledMessage(cfg, [{ st: "win", pk: "a" }, { st: "loss", pk: "b" }]);
ok(many.title.startsWith("🏈 American Football · 2 settled: 1 ✅ 1 ❌"), "a batch is one message with counts", many);

/* storage + phone line, as in tests/push-all.test.mjs */
const store = () => { const m = new Map(); let n = 0; return { m,
  get: async (k) => { const x = m.get(k); return x ? { etag: x.e, text: async () => x.b } : null; },
  put: async (k, v, o) => { const x = m.get(k), c = o && o.onlyIf; if (c && (c.etagMatches && (!x || x.e !== c.etagMatches) || c.etagDoesNotMatch === "*" && x)) return null; m.set(k, { b: String(v), e: "e" + ++n }); return { etag: "e" + n }; } }; };
const phone = () => { const c = crypto.createECDH("prime256v1"); return { endpoint: "https://web.push.apple.com/af1", keys: { p256dh: c.generateKeys("base64url"), auth: crypto.randomBytes(16).toString("base64url") }, off: false, at: Date.now() }; };
const sent = []; globalThis.fetch = async (u, o) => { sent.push(o.headers); return { status: 201 }; };
const B = store(), env = { TT_BUCKET: B };
await B.put("push-v1/state.json", JSON.stringify({ v: 1, subs: [phone()], out: [], log: [], gone: [] }));
const state = () => JSON.parse(B.m.get("push-v1/state.json").b);

/* first batch at once; the same pick again is deduped; a new pick inside ten minutes joins one queued batch */
let r = await pushSettled(env, cfg, [{ id: "p1|win", st: "win", pk: "Over 44.5", mt: "A vs B" }]);
ok(sent.length === 1 && sent[0].Topic.startsWith("af-settled-"), "first batch sent at once, with a Topic so an offline phone gets only the newest", sent);
r = await pushSettled(env, cfg, [{ id: "p1|win", st: "win", pk: "Over 44.5", mt: "A vs B" }]);
ok(r.deduped === 1 && sent.length === 1, "the same settled pick is never told twice", r);
r = await pushSettled(env, cfg, [{ id: "p2|loss", st: "loss", pk: "Under 44.5", mt: "C vs D" }]);
ok(r.queued && sent.length === 1, "a pick settling minutes later does not ring again at once", r);
r = await pushSettled(env, cfg, [{ id: "p3|win", st: "win", pk: "Over 41.5", mt: "E vs F" }]);
ok(r.queued && state().out.filter((m) => m.kind === "settled").length === 1 && state().out[0].items.length === 2, "and the next joins the same queued batch", state().out);
await pushRetry(env, cfg);
ok(sent.length === 1, "the queued batch waits its ten minutes", sent.length);

/* pause/reopen hysteresis: baseline silent, flap silent, confirmed change told once, batched, gap kept */
const t0 = Date.now();
r = await pushTrust(env, cfg, { NFL: "ok", NCAAF: "paused" }, t0);
ok(r.baseline === 2 && sent.length === 1, "first sight is a silent baseline, not a flood", r);
r = await pushTrust(env, cfg, { NFL: "paused", NCAAF: "probation" }, t0 + H);
ok(r.pending === 2 && sent.length === 1, "a pause/reopen is not announced on first sight", r);
r = await pushTrust(env, cfg, { NFL: "ok", NCAAF: "paused" }, t0 + 2 * H); /* flapped back */
ok(!r.pending && sent.length === 1, "a flap back inside the confirm window rings nobody", r);
await pushTrust(env, cfg, { NFL: "paused", NCAAF: "probation" }, t0 + 3 * H);
r = await pushTrust(env, cfg, { NFL: "paused", NCAAF: "probation" }, t0 + 5 * H + 6e4);
ok(r.told === 2 && sent.length === 2 && state().log[0].title.includes("🏈 American Football") && /1 league paused, 1 reopened/.test(state().log[0].title), "a change still true two hours on is told once, both leagues in one message", state().log[0]);
r = await pushTrust(env, cfg, { NFL: "paused", NCAAF: "probation" }, t0 + 6 * H);
ok(sent.length === 2, "the same state is not told again", r);
await pushTrust(env, cfg, { NFL: "ok", NCAAF: "probation" }, t0 + 7 * H);
r = await pushTrust(env, cfg, { NFL: "ok", NCAAF: "probation" }, t0 + 9 * H + 6e4);
ok(r.waiting === 1 && sent.length === 2, "at most one pause/reopen message in six hours", r);

/* cron catch-up: due by elapsed time, nightly tune caught up the same day */
const at = (iso) => Date.parse(iso);
ok(dueJobs({}, at("2027-01-02T10:07:00Z")).settle === true, "no record: settlement is due at any tick, not only on the exact minute");
ok(dueJobs({ settle: at("2027-01-02T10:00:00Z"), learn: at("2027-01-02T10:00:00Z"), trust: at("2027-01-02T10:00:00Z") }, at("2027-01-02T10:05:00Z")).settle === false, "just run: not run again five minutes later");
ok(dueJobs({ settle: at("2027-01-02T09:00:00Z") }, at("2027-01-02T10:07:00Z")).settle === true, "a missed tick is caught up at the next one");
ok(dueJobs({ tuneDay: "2027-01-01" }, at("2027-01-02T09:00:00Z")).tune === true && dueJobs({ tuneDay: "2027-01-02" }, at("2027-01-02T09:00:00Z")).tune === false && dueJobs({}, at("2027-01-02T01:00:00Z")).tune === false, "the nightly tune is caught up the same day, once");

/* page + service worker: own name, offline said once, shell kept for offline, no other sport's name */
const sw = fs.readFileSync(new URL("../sw-app.js", import.meta.url), "utf8");
const page = fs.readFileSync(new URL("../parts/17-phone-app/02-app-notify.js", import.meta.url), "utf8");
const manifest = JSON.parse(fs.readFileSync(new URL("../manifest.json", import.meta.url), "utf8"));
ok(manifest.name.includes("🏈") && sw.includes("🏈 American Football") && !/basketball/i.test(sw.replace(/under basketball's address[^*]*/, "")), "PWA and push say American Football 🏈, never basketball");
ok(sw.includes('"manifest.json", "icons/app-192.png", "icons/app-512.png"'), "install keeps manifest and icons, so the app opens offline");
ok(page.includes('NAME = "🏈 American Football"') && page.includes('addEventListener("offline"') && page.includes('addEventListener("online"') && page.includes("18e5"), "offline/back-online is said once under one tag, flapping throttled");
ok(!/tell\(k,/.test(page) && page.includes("if (lines.length) tell(lines)"), "the open page batches settled picks into one message too");
console.log((fail ? "FAIL" : "PASS") + " american football notifications: " + pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
