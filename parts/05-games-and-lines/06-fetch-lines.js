/* PART of index.html. */
/* Design (owner's order of 30 December 2026: the latest line counts): the match list carries the lines the server has kept. They stand on the screen at once; when they were read more than ten minutes ago the
   bookmakers are asked for this game at the same moment, and what they say takes their place. */
const AF_LIST_YOUNG_MS = 10 * 60000;
function afListYoung(v) { const age = Date.now() - Number(v && v.checkedAt); return !!(v && v.ev) && age >= -60000 && age < AF_LIST_YOUNG_MS; }
/* LOCKED INPUT fetchLines: owner order, do not change. */
async function fetchLines(forceRefresh) {
  const f = AppState.fixture, lg = curLeague();
  if (!lg || !f) { marketStatus("Choose a SportyBet fixture above.", true); return; }
  setTag("mAutoTag", false);
  const listed = !forceRefresh && f.verifiedEvent && f.verifiedEvent.ev ? f.verifiedEvent : null;
  if (listed) afShowLines(f, listed);
  if (afListYoung(listed)) return;
  const result = await afFetchVerifiedPrematchEvent(f, !!forceRefresh);
  if (AppState.fixture !== f) { engineDebug("market lookup discarded (match changed)"); return; }
  if (listed && !(result && (result.ev || result.rejected))) return; /* nobody answers now: the kept lines count */
  if (listed && result.ev && !(Array.isArray(result.ev.markets) && result.ev.markets.length)) return;
  afShowLines(f, result);
}
/* END LOCKED INPUT */
/* LOCKED INPUT afShowLines: owner order, do not change. */
function afShowLines(f, result) {
  if (!result || !result.ev) {
    AppState.odds = null; AppState.marketSnapshot = null; AF_ALL_LINE_INPUTS.forEach((id) => setVal(id, ""));
    marketStatus(((result && result.err) || "SportyBet event verification failed.") + " No line has been assumed.", true); return;
  }
  const ev = result.ev, bookEventId = result.bookEventId;
  AppState.sportyEvent = ev; AppState.sportyEventLookupId = result.id;
  const lines = afLinesFromMarkets(Array.isArray(ev.markets) ? ev.markets : [], bookEventId, ev);
  const checkedAt = Number(result.checkedAt || ev.checkedAt) || Date.now();
  AppState.marketSnapshot = { ev, id: result.id, bookEventId, checkedAt, fixtureId: String(f.eventId || "") };
  AppState.odds = Object.assign({ eventId: bookEventId, lookupId: result.id, verified: true, fetchedAt: checkedAt, snapshotAt: Number(result.checkedAt || ev.checkedAt) || 0, sportyMarkets: Array.isArray(ev.sportyMarkets) ? ev.sportyMarkets : null, sportyCatalogue: Array.isArray(ev.sportyCatalogue) ? ev.sportyCatalogue : null, catalogueAt: Number(ev.catalogueAt || 0) || null }, lines);
  afFillLineBoxes(lines);
  const have = AF_ACTIVE_MARKETS.filter((mk) => lines[mk]);
  if (!have.length) { setTag("mAutoTag", false); marketStatus("The match is listed, but none of the five markets has a line yet.", true); return; }
  setTag("mAutoTag", true);
  const cat = Array.isArray(ev.sportyCatalogue) ? ev.sportyCatalogue : [], catTxt = AF_ACTIVE_MARKETS.map((mk) => { const r = AF_SPORTY_FIRST.mainRow(cat, mk); if (!r) return null; const o = (r.outcomes || []).map((x) => Number(x.odds) > 1 ? Number(x.odds).toFixed(2) : "NaN").join("/"); return AF_MARKETS[mk].label + " " + String(r.specifier).split("=")[1] + " @" + o; }).filter(Boolean);
  marketStatus("Bangbet lines: " + have.map((mk) => AF_MARKETS[mk].label + " " + afLineBoxValue(mk, lines[mk].line)).join("; ") + (have.length < 5 ? ". Not listed: " + AF_ACTIVE_MARKETS.filter((mk) => !lines[mk]).map((mk) => AF_MARKETS[mk].label).join(", ") + "." : ".") + (catTxt.length ? " SportyBet main (odds display only): " + catTxt.join("; ") + "." : ""), false);
}
/* END LOCKED INPUT */
