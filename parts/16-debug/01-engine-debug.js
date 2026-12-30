/* PART of index.html. */
/* Design: Leagues: NFL and NCAA FBS. Markets: full game, first half, each team's total and the handicap. */
"use strict";
function isFiniteVal(v) { if (typeof v === "number") return Number.isFinite(v); if (typeof v === "string") return v.trim() !== "" && Number.isFinite(Number(v)); return false; }
const AF_BUILD = "af-engine-v1.0-20261221";
const WORKER_URL = "https://thebetceo-tabletennis.dianatiaseca06.workers.dev/";
const WORKER_BASE_URL = WORKER_URL.replace(/\/+$/, "");
const AF_CONFIG = Object.freeze({
  lastN: 10, minGames: 10, h2hMax: 10,
  minOppGames: 3, minLeagueGames: 60,
  lineRange: { ft: [20, 95], h1: [8, 50], tth: [3, 60], tta: [3, 60], hcp: [-45, 45] },
  maxProbSide: 0.85,
  volatilityMult: 1.6, maxPairPicksPerDay: 5, maxPlayerPicksPerDay: 5
});
const AF_MARKETS = Object.assign(Object.create(null), {
  ft: { id: 225, label: "Total Points" },
  h1: { id: 68, label: "1st Half Total" },
  tth: { id: 227, label: "Home Team Total" },
  tta: { id: 228, label: "Away Team Total" },
  hcp: { id: 223, label: "Handicap" }
});
/* LOCKED NOTE #3: chosen by the owner, see LOCKED-NOTES.md. */
const AF_ACTIVE_MARKETS = Object.freeze(["ft", "h1", "tth", "tta", "hcp"]);
const AF_MARKET_OF_ID = Object.freeze(Object.assign(Object.create(null), { 225: "ft", 68: "h1", 227: "tth", 228: "tta", 223: "hcp" }));
/* Design: how far a line usually has to stand from the fair one for a win chance of 52.5%. The edge that a game needs is worked out for that game by the formula; the learner makes it
   larger or smaller in proportion to these. */
const AF_BASE_EDGE = Object.freeze({
  nfl: { ft: 0.9, h1: 0.6, tth: 0.6, tta: 0.6, hcp: 0.8 },
  ncaaf: { ft: 1.0, h1: 0.7, tth: 0.65, tta: 0.65, hcp: 1.0 }
});
const TRACKER_KEY = "AF_TRACKER_V1";
const AF_IMPORT_WORKER_PICKS = false;

const AF_TEST_MODE = /[?&]afTest=1\b/.test(location.search) || !!window.__AF_NO_TRACKER;
function afIsHcp(mk) { return String(mk || "") === "hcp"; }
function afHcpText(m) { const v = -Number(m); return (v > 0 ? "+" : "") + (Math.round(v * 100) / 100); }
/* Design: a handicap's saved line is the margin the home side has to beat; the tables show it from the home side, "-3.5" or "3.5", and the picked team's own line stands in the pick. */
function afLineText(p) { return !p || !isFiniteVal(p.line) ? "" : afIsHcp(p.marketKey) ? String(Math.round((0 - Number(p.line)) * 100) / 100 || 0) : String(p.line); }
function afTableText(p) { const t = String(p && p.pick || ""); return p && afIsHcp(p.marketKey) ? t.replace(/^HOME(?=\s)/, String(p.homeTeam || "HOME").replace(/\$/g, "")).replace(/^AWAY(?=\s)/, String(p.awayTeam || "AWAY").replace(/\$/g, "")) : t; }
function afPickText(mk, side, line) {
  if (!afIsHcp(mk)) return side + " " + line;
  return side === "OVER" ? "HOME " + afHcpText(line) : "AWAY " + afHcpText(-Number(line));
}
function afSideOfPick(pick) { const m = /^(OVER|UNDER|HOME|AWAY)\b/i.exec(String(pick || "").trim()); if (!m) return ""; const s = m[1].toUpperCase(); return s === "HOME" ? "OVER" : s === "AWAY" ? "UNDER" : s; }
window.afSideOfPick = afSideOfPick; window.afPickText = afPickText;

let g_engineDebugLog = [];
const g_fetchLog = [];
const g_trackerLog = [];
function trackerDebug(msg, data) { try { g_trackerLog.unshift("[" + new Date().toLocaleTimeString("en-US") + "] " + msg + (data ? " | " + (() => { try { return String(JSON.stringify(data)); } catch (_j) { return String(data); } })().slice(0, 600) : "")); if (g_trackerLog.length > 40) g_trackerLog.length = 40; } catch (_e) {} }
function engineDebug(msg, data) { try { if (typeof AFDB !== "undefined") AFDB.log(/soft-failure/i.test(msg) ? "WARN" : /fail|crash|error|breakdown|unhandled/i.test(msg) ? "ERROR" : /miss/i.test(msg) ? "WARN" : /^Fixture|fetch/i.test(msg) ? "FETCH" : "ENGINE", "ENGINE", msg, data); } catch (_e) {} try { g_engineDebugLog.unshift("[" + new Date().toLocaleTimeString("en-US") + "] " + msg + (data ? " | " + (() => { try { return String(JSON.stringify(data)); } catch (_j) { return String(data); } })().slice(0, 600) : "")); if (g_engineDebugLog.length > 400) g_engineDebugLog.length = 400; } catch (_e) {} }
function withErrorBoundary(fn, tag) { return async function () { try { return await fn.apply(this, arguments); } catch (e) { engineDebug(tag + " crashed", { error: String(e && e.message || e) }); addIssue(tag + " failed: " + (e && e.message || e)); return undefined; } }; }
function reportSoftFailure(tag, err) { engineDebug("soft-failure " + tag, { error: String(err && err.message || err) }); }
const g_issues = [];
function addIssue(s) { try { if (typeof AFDB !== "undefined") AFDB.log("ERROR", "ISSUE", String(s).replace(/<[^>]*>/g, "").slice(0, 300)); } catch (_e) {} s = String(s).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").slice(0, 300); setEngineAlert(true); if (g_issues[0] && g_issues[0].endsWith("] " + s)) return; g_issues.unshift("[" + new Date().toLocaleTimeString("en-US") + "] " + s); if (g_issues.length > 60) g_issues.length = 60; }
function setEngineAlert(on) { on = !!on || window.__afSaveFailures > 0; /* picks that can not be saved keep the alarm on, also at a new match */ try { document.body.classList.toggle("engine-alert", !!on); const b = document.getElementById("headerErrorBtn"); if (b) { b.classList.toggle("active", !!on); b.style.display = ""; b.style.opacity = on ? "1" : ""; b.style.pointerEvents = on ? "auto" : ""; b.style.visibility = on ? "visible" : "hidden"; } } catch (_e) {} }
function escapeHtml(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

const NaNv = Number.NaN;
const mean = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaNv);
const sd = (a) => { if (a.length < 2) return NaNv; const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1)); };
const fmt1 = (v) => (isFiniteVal(v) ? Number(v).toFixed(1) : "NaN");
const fmtPct = (v) => (isFiniteVal(v) ? (v * 100).toFixed(1) + "%" : "NaN");
function erf(x) { const s = x < 0 ? -1 : 1; x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
const normCdf = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
function parseSeries(id) {
  const el = document.getElementById(id); if (!el) return [];
  const raw = String(el.value || "").trim(); if (!raw) return [];
  /* an empty place between commas is a missing game: it keeps its place, so the two sides of a meeting stay paired by position */
  const parts = raw.split(/[,;]/);
  while (parts.length && parts[parts.length - 1].trim() === "") parts.pop();
  return parts.flatMap((part) => { const toks = part.trim().split(/\s+/).filter((x) => x !== ""); return toks.length ? toks.map((x) => (/^\d+$/.test(x) ? Number(x) : NaNv)) : [NaNv]; });
}
function seriesValid(arr) { return arr.every((x) => Number.isSafeInteger(x) && x >= 0); }
const AF_LEAGUE_LIST = Object.freeze([{ key: "nfl", name: "USA - NFL" }, { key: "ncaaf", name: "USA - NCAA" }]);
const AF_LEAGUES = Object.create(null);
AF_LEAGUE_LIST.forEach((l) => { AF_LEAGUES[l.key] = { key: l.key, name: l.name, tids: [] }; });
function normLeagueName(n) { return String(n == null ? "" : n).normalize("NFKC").replace(/\s+/g, " ").trim(); }
function leagueKeyOf(name) {
  const s = normLeagueName(name), low = s.toLowerCase();
  const hit = AF_LEAGUE_LIST.find((l) => l.key === low || l.name.toLowerCase() === low);
  return hit ? hit.key : low.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
function curLeague() { const v = (document.getElementById("leagueSelect") || {}).value || ""; return AF_LEAGUES[v] || null; }
const g_afNumbers = {};
/* LOCKED INPUT leagueStats: owner order, do not change. */
function leagueStats(lg) {
  const k = lg && (lg.key || leagueKeyOf(lg.name || lg)), N = k && g_afNumbers[k];
  return N && Number(N.n) > 0 ? N : null;
}
/* END LOCKED INPUT */
