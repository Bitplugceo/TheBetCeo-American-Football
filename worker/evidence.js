/* Immutable evidence: append-only day shards, compareAndSwap via etag when
   available. No price, receipt or closing record is stored (1 Jan 2027). */
export function validateRecord(rec) {
  if (!rec || !rec.id || !Array.isArray(rec.rows)) return { ok: false, why: "bad record" };
  if (/"(paid|priceReceipt|receipt|shadowPrice)"/.test(JSON.stringify(rec))) return { ok: false, why: "price/receipt must not be stored" };
  return { ok: true };
}
export async function appendOnly(bucket, key, rec) {
  const cur = await bucket.get(key);
  const rows = cur ? JSON.parse(await cur.text()) : [];
  if (rows.some((r) => r.id === rec.id)) return { ok: true, duplicate: true };
  rows.push(rec);
  await bucket.put(key, JSON.stringify(rows), cur && cur.etag ? { onlyIf: { etagMatches: cur.etag } } : undefined);
  return { ok: true, count: rows.length };
}
export const compareAndSwap = appendOnly;
