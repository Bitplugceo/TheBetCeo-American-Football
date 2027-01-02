/* Design (owner, 2 Jan 2027, LOCKED #52): Diana books on SportyBet directly.
   A booking code is made from SportyBet catalogue IDs only: the event,
   market and outcome numbers and the specifier exactly as SportyBet lists
   them, main line and listed market only (the five markets below; winner
   never). At most 50 legs in one code. Odds are display only: they are
   never sent here and decide nothing. Every question goes through the
   gate's booking lane, so SportyBet is asked as little as possible. */
import { sbGate } from "./gate.js";

export const MAX_BOOK_SELECTIONS = 50;
/* marketId -> the only outcome IDs that market may book, and its specifier */
export const BOOK_MARKETS = { "225": { outcomes: ["12", "13"], spec: /^total=\d+(?:\.\d+)?$/ },
  "68": { outcomes: ["12", "13"], spec: /^total=\d+(?:\.\d+)?$/ },
  "227": { outcomes: ["12", "13"], spec: /^total=\d+(?:\.\d+)?$/ },
  "228": { outcomes: ["12", "13"], spec: /^total=\d+(?:\.\d+)?$/ },
  "223": { outcomes: ["1714", "1715"], spec: /^hcp=[+-]?\d+(?:\.\d+)?$/ } };
export function cleanSelections(sels) {
  if (!Array.isArray(sels) || sels.length < 1 || sels.length > MAX_BOOK_SELECTIONS) return { error: "selections_must_be_1_to_" + MAX_BOOK_SELECTIONS };
  const out = [], seen = new Set();
  for (let i = 0; i < sels.length; i++) {
    const s = sels[i]; if (!s || typeof s !== "object" || Array.isArray(s)) return { error: "invalid_selection_at_index_" + i };
    const field = (v) => typeof v === "string" ? v.trim() : typeof v === "number" && Number.isFinite(v) ? String(v) : null;
    let eventId = field(s.eventId); const marketId = field(s.marketId), outcomeId = field(s.outcomeId), specifier = s.specifier == null ? "" : field(s.specifier);
    if (eventId === null || marketId === null || outcomeId === null || specifier === null) return { error: "selection_" + i + "_malformed" };
    if (!eventId || !marketId || !outcomeId) return { error: "selection_" + i + "_missing_required_field" };
    if (/^\d+$/.test(eventId)) eventId = "sr:match:" + eventId;
    const mk = BOOK_MARKETS[marketId];
    if (!/^sr:match:\d{1,20}$/.test(eventId) || !mk || !mk.outcomes.includes(outcomeId) || !mk.spec.test(specifier)) return { error: "selection_" + i + "_not_a_catalogue_market" };
    const plain = (v) => (/^[+-]?\d+(\.\d+)?$/.test(v) ? String(Number(v)) : v), k = eventId.replace(/:0+(?=\d)/, ":") + "|" + marketId + "|" + specifier.split("=").map(plain).join("="); /* 21.50 is 21.5 */ if (seen.has(k)) return { error: "selection_" + i + "_duplicate_market" }; seen.add(k);
    out.push({ eventId, marketId, outcomeId, specifier });
  }
  return { selections: out };
}
export function bookReason(bizCode, message) {
  const m = String(message || "").toLowerCase();
  if (bizCode === 10000) return "ok"; if (bizCode === 19411 || /too many (requests|attempts)|rate.?limit|too frequent|slow down/.test(m)) return "rate_limited";
  if (/login|auth|token|session/.test(m)) return "auth_required";
  if (/\bevent\b.*\bend(s|ed)?\b|finished|result/.test(m)) return "event_finished";
  if (/odds|price|change/.test(m)) return "odds_changed";
  if (/suspend|closed|not open|inactive/.test(m)) return "market_suspended";
  if (/stake|amount|limit|maximum|minimum/.test(m)) return "stake_limit"; if (/not exist|invalid|not found|unknown/.test(m)) return "selection_not_found";
  return "upstream_rejected";
}
const gateRefusal = (r) => ({ ok: false, status: 429, error: "rate_limited", reason: "gate_" + r.gate, message: r.reason || null, retryAt: r.retryAt || null });
export async function bookSelections(env, selections) {
  const r = await sbGate(env, { path: "orders/share", method: "POST", body: JSON.stringify({ selections }), kind: "book", owner: "tt", reuseMs: 0, maxWaitMs: 25e3 });
  if (r.gate === "paused" || r.gate === "limited" || r.gate === "busy" || r.gate === "cap") return gateRefusal(r);
  if (r.gate !== "ok") return { ok: false, status: 502, error: "upstream_fetch_failed", message: r.error || null };
  let data = null; try { data = JSON.parse(r.text); } catch (_e) {}
  if (!data) return { ok: false, status: 502, error: "upstream_not_json", upstreamStatus: r.status };
  const bizCode = data.bizCode != null ? Number(data.bizCode) : null, message = data.message != null ? String(data.message) : "";
  if (bizCode === 10000 && data.data && typeof data.data.shareCode === "string" && data.data.shareCode.trim()) return { ok: true, status: 200, bizCode, data: { shareCode: data.data.shareCode.trim(), shareURL: [data.data.shareURL, data.data.shareUrl].find((x) => typeof x === "string" && x) || "" } };
  const why = bizCode === 10000 ? "missing_share_code" : bookReason(bizCode, message); if (why === "rate_limited") return { ok: false, status: 429, error: "rate_limited", reason: why, message, bizCode, upstreamStatus: r.status };
  return { ok: false, status: bizCode === 10000 ? 502 : r.status >= 200 && r.status < 300 ? 422 : 502, error: message || "upstream_error", reason: why, bizCode, upstreamStatus: r.status };
}
export async function bookingLookup(env, code) {
  const c = String(code || "").toUpperCase();
  if (!/^[A-Z0-9]{4,12}$/.test(c)) return { ok: false, status: 400, error: "bad_code", message: "code must be 4-12 letters or digits" };
  const r = await sbGate(env, { path: "orders/share/" + encodeURIComponent(c), method: "GET", kind: "book", owner: "tt", reuseMs: 0, maxWaitMs: 25e3 });
  if (r.gate === "paused" || r.gate === "limited" || r.gate === "busy" || r.gate === "cap") return gateRefusal(r);
  if (r.gate !== "ok") return { ok: false, status: 502, error: "upstream_fetch_failed", message: r.error || null };
  let data = null; try { data = JSON.parse(r.text); } catch (_e) {}
  if (!data) return { ok: false, status: 502, error: "upstream_not_json", upstreamStatus: r.status };
  if (Number(data.bizCode) !== 10000) return { ok: false, status: 422, error: data.message || "upstream_error", bizCode: data.bizCode != null ? Number(data.bizCode) : null };
  return Object.assign({ ok: true, status: 200 }, data);
}
