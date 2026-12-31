/* PART of index.html. */
async function afLearnFlush(force) {
  if (g_afLearnBusy || (!force && Date.now() - g_afLearnFlushAt < 120000)) return { skipped: true };
  const q = afLearnLoad(), rows = Object.values(q).filter((r) => r && Number(r.t) > Date.now() - 864e5);
  if (!rows.length) { if (Object.keys(q).length) localStorage.setItem(AF_LEARN_Q, "{}"); return { sent: 0 }; }
  g_afLearnBusy = true; g_afLearnFlushAt = Date.now();
  try {
    const r = await fetch(AF_WORKER_URL + "/af/learn", { signal: AbortSignal.timeout(15000), method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rows: rows.slice(0, 400) }) });
    const j = await r.json().catch(() => null);
    if (r.ok && j && j.ok) { const cur = afLearnLoad(), later = new Set(Array.isArray(j.later) ? j.later.map(String) : []); /* too early for the server: they are sent again another day */ rows.slice(0, 400).forEach((x) => { const k = x.id + "|" + x.mk; if (cur[k] && cur[k].at === x.at && !later.has(k)) delete cur[k]; }); localStorage.setItem(AF_LEARN_Q, JSON.stringify(cur)); return { sent: rows.length, added: j.added, updated: j.updated, refused: j.refused }; }
    return { sent: 0, error: (j && j.error) || "HTTP " + r.status };
  } catch (e) { return { sent: 0, error: String(e && e.message || e) }; }
  finally { g_afLearnBusy = false; }
}
window.afLearnFlush = afLearnFlush;
