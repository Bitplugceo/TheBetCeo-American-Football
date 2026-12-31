import { validateRecord, appendOnly } from "./evidence.js";
export async function evidenceRoute(request, env, json) {
  const p = new URL(request.url).pathname;
  if (p === "/evidence/v2/predictions" && request.method === "POST") {
    if (!env.TT_BUCKET) return json({ ok: false, error: "no_r2_binding" }, 503);
    const body = await request.text();
    if (body.length > 1048576) return json({ ok: false, error: "body_too_large" }, 413);
    let rec; try { rec = JSON.parse(body); } catch { return json({ ok: false, error: "bad_json" }, 400); }
    const v = validateRecord(rec); if (!v.ok) return json({ ok: false, error: v.why }, 400);
    const day = new Date(rec.at || Date.now()).toISOString().slice(0, 10);
    const r = await appendOnly(env.TT_BUCKET, "af-evidence2/predictions/" + day + ".json", rec);
    return json({ ok: true, ...r });
  }
  if (p === "/evidence/v2/closing" && request.method === "POST") {
    if (!env.TT_BUCKET) return json({ ok: false, error: "no_r2_binding" }, 503);
    const body = await request.text();
    if (body.length > 262144) return json({ ok: false, error: "body_too_large" }, 413);
    let rec; try { rec = JSON.parse(body); } catch { return json({ ok: false, error: "bad_json" }, 400); }
    if (!rec || rec.kind !== "closing" || !["T-60", "T-15", "last"].includes(rec.slot)) return json({ ok: false, error: "bad_closing" }, 400);
    if (JSON.stringify(rec).includes('"paid"')) return json({ ok: false, error: "price value must not be stored" }, 400);
    rec.id = "closing:" + String(rec.fixture && rec.fixture.id) + ":" + rec.slot + ":" + String(rec.fixture && rec.fixture.start);
    const day = new Date(rec.at || Date.now()).toISOString().slice(0, 10);
    const r = await appendOnly(env.TT_BUCKET, "af-evidence2/closing/" + day + ".json", rec);
    return json({ ok: true, ...r });
  }
  if (p === "/evidence/v2/report" && request.method === "GET") {
    if (!env.TT_BUCKET) return json({ ok: false, error: "no_r2_binding" }, 503);
    const day = new URL(request.url).searchParams.get("day") || new Date().toISOString().slice(0, 10);
    const o = await env.TT_BUCKET.get("af-evidence2/predictions/" + day + ".json");
    const rows = o ? JSON.parse(await o.text()) : [];
    return json({ ok: true, day, records: rows.length });
  }
  return null;
}
