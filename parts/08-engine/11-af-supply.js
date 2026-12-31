/* PART of index.html. */
/* Supply wiring: live-feeds o.context (last-5 rest/pace computed here;
   EPA from nflverse and wind from NWS fetched free, cached, budgeted,
   backoff on refusal; unknown stays unknown and widens), alternate
   SportyBet-listed ladder selection through the shared formula, side-part
   learning and calibration settled rows from tracked picks, and closing
   capture scheduling (T-60/T-15/last, missed never backfilled, no price
   stored or shown). Endpoints unverified: nflverse play-by-play release
   CSV (CC-BY, FTN CC-BY-SA isolated/not used) and api.weather.gov
   (free any purpose, descriptive User-Agent required server-side; the
   browser cannot set it, so refusals back off). Coefficients that use
   these inputs remain the labelled placeholders in AFBatch5/6. */
const AFSupply = (() => {
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const fin = (x) => Number.isFinite(Number(x)) && x !== null && x !== undefined && x !== "";
  const cache = { epa: {}, wind: {} };
  const scheduled = new Set();
  function guard(o) { let calls = 0, last = -Infinity, backoffUntil = 0, refusals = 0, day = "";
    return { shouldCall(now) { const d = new Date(now).toISOString().slice(0, 10);
        if (d !== day) { day = d; calls = 0; }
        if (now < backoffUntil) return { call: false, why: "backoff", retryAt: backoffUntil };
        if (calls >= o.dailyCap) return { call: false, why: "budget" };
        if (now - last < o.spacingMs) return { call: false, why: "spacing" };
        return { call: true, why: "stale" }; },
      recordCall(now) { calls++; last = now; },
      recordRefusal(now) { refusals++; backoffUntil = now + Math.min(21600000, 900000 * Math.pow(2, refusals - 1)); } }; }
  const epaGuard = guard({ dailyCap: 4, spacingMs: 3600000 });
  const nwsGuard = guard({ dailyCap: 48, spacingMs: 60000 });
  const last5 = (g) => (Array.isArray(g) ? g.filter((x) => x && fin(x.t)).slice().sort((a, b) => b.t - a.t).slice(0, 5) : []);
  function contextFrom(o, now) { o = o || {}; now = Number(now) || Date.now();
    const f = o.fixture || {}, c = Object.assign({}, o.context || {});
    const gH = last5(o.gH), gA = last5(o.gA), start = Number(f.start) || now;
    if (c.restDiff === undefined && gH.length && gA.length)
      c.restDiff = Math.round(((start - gH[0].t) - (start - gA[0].t)) / 86400000);
    const pace = (g) => { const v = g.filter((x) => fin(x.pf) && fin(x.pa)); return v.length ? v.reduce((s, x) => s + Number(x.pf) + Number(x.pa), 0) / v.length : null; };
    if (c.paceDiff === undefined && pace(gH) !== null && pace(gA) !== null) c.paceDiff = pace(gH) - pace(gA);
    if (c.dome === undefined && typeof f.dome === "boolean") c.dome = f.dome;
    if (c.windMph === undefined && fin(f.windMph)) c.windMph = Number(f.windMph);
    if (c.qbOut === undefined && typeof f.qbOut === "boolean") c.qbOut = f.qbOut;
    if (c.travelKm === undefined && fin(f.travelKm)) c.travelKm = Number(f.travelKm);
    const ek = [f.home, f.away].join("|"), wk = [f.lat, f.lon, start].join("|");
    if (c.epaDiff === undefined && cache.epa[ek] && fin(cache.epa[ek].epaDiff)) c.epaDiff = cache.epa[ek].epaDiff;
    if (c.windMph === undefined && cache.wind[wk] && fin(cache.wind[wk].windMph)) c.windMph = cache.wind[wk].windMph;
    c.source = "last-5 rest/pace live; EPA nflverse CC-BY unverified endpoint; wind NWS free unverified endpoint; unknown widens";
    return c; }
  /* shift the shared-formula scores by the capped context terms, live */
  function applyContext(model, o, now) { if (!model || !model.honest || typeof AFBatch5 === "undefined" || typeof AFFormula === "undefined") return model;
    const t = AFBatch5.terms((o && o.context) || {});
    if (!t.dt && !t.dd) return model;
    const m = AFFormula.scores(model.honest.lk, model.honest.t + t.dt, model.honest.d + t.dd);
    m.half = model.honest.half; m.book = model.honest.book; m.ours = model.honest.ours;
    m.trust = model.honest.trust; m.move = model.honest.move; model.honest = m; model.contextTerms = t;
    return model; }
  function epaFromCsv(csv, home, away) { const lines = String(csv || "").split(/\r?\n/); if (lines.length < 2) return undefined;
    const head = lines[0].split(","), gi = head.indexOf("game_id"), ti = head.indexOf("posteam"), ei = head.indexOf("epa");
    if (gi < 0 || ti < 0 || ei < 0) return undefined;
    const per = {};
    for (let i = 1; i < lines.length; i++) { const v = lines[i].split(","); if (v.length <= Math.max(gi, ti, ei)) continue;
      const team = v[ti]; if (team !== home && team !== away) continue; const e = Number(v[ei]); if (!Number.isFinite(e)) continue;
      (per[team] = per[team] || {}); (per[team][v[gi]] = per[team][v[gi]] || []).push(e); }
    const avg = (team) => { const games = Object.keys(per[team] || {}).slice(-5); if (!games.length) return null;
      const all = games.flatMap((g) => per[team][g]); return all.reduce((s, x) => s + x, 0) / all.length; };
    const h = avg(home), a = avg(away); return h === null || a === null ? undefined : h - a; }
  async function fetchEpa(fetchFn, season, home, away, now) { now = Number(now) || Date.now();
    const key = [home, away].join("|"), hit = cache.epa[key];
    if (hit && now - hit.at < 86400000) return Object.assign({ cached: true }, hit);
    const g = epaGuard.shouldCall(now); if (!g.call) return { epaDiff: undefined, why: g.why, label: "nflverse CC-BY, endpoint unverified" };
    epaGuard.recordCall(now);
    try { const url = "https://github.com/nflverse/nflverse-data/releases/download/pbp/play_by_play_" + Number(season) + ".csv";
      const r = await fetchFn(url); if (!r || !r.ok) { epaGuard.recordRefusal(now); return { epaDiff: undefined, why: "refused/backoff", label: "nflverse CC-BY, endpoint unverified" }; }
      const epaDiff = epaFromCsv(await r.text(), home, away);
      const out = { epaDiff, at: now, label: "nflverse CC-BY (FTN CC-BY-SA isolated), endpoint unverified, last-5 EPA/play" };
      if (epaDiff !== undefined) cache.epa[key] = out; return out;
    } catch (_e) { epaGuard.recordRefusal(now); return { epaDiff: undefined, why: "refused/backoff", label: "nflverse CC-BY, endpoint unverified" }; } }
  function windFromNws(j, start) { const ps = j && j.properties && j.properties.periods; if (!Array.isArray(ps) || !ps.length) return undefined;
    let best = null, bd = Infinity;
    ps.forEach((p) => { const d = Math.abs(Date.parse(p.startTime) - Number(start)); if (d < bd) { bd = d; best = p; } });
    const m = best && String(best.windSpeed || "").match(/(\d+(?:\.\d+)?)\s*mph/i); return m ? Number(m[1]) : undefined; }
  async function fetchWind(fetchFn, lat, lon, start, now) { now = Number(now) || Date.now();
    if (!fin(lat) || !fin(lon)) return { windMph: undefined, why: "no venue coordinates (none invented)" };
    const key = [lat, lon, start].join("|"), hit = cache.wind[key];
    if (hit && now - hit.at < 3600000) return Object.assign({ cached: true }, hit);
    const g = nwsGuard.shouldCall(now); if (!g.call) return { windMph: undefined, why: g.why };
    nwsGuard.recordCall(now);
    try { const r = await fetchFn("https://api.weather.gov/points/" + Number(lat).toFixed(4) + "," + Number(lon).toFixed(4));
      if (!r || !r.ok) { nwsGuard.recordRefusal(now); return { windMph: undefined, why: "refused/backoff" }; }
      const pts = await r.json(), hourly = pts && pts.properties && pts.properties.forecastHourly;
      if (!hourly) return { windMph: undefined, why: "no hourly forecast (unverified shape)" };
      const r2 = await fetchFn(hourly); if (!r2 || !r2.ok) { nwsGuard.recordRefusal(now); return { windMph: undefined, why: "refused/backoff" }; }
      const windMph = windFromNws(await r2.json(), start);
      const out = { windMph, at: now, label: "NWS api.weather.gov free any purpose, endpoint unverified" };
      if (windMph !== undefined) cache.wind[key] = out; return out;
    } catch (_e) { nwsGuard.recordRefusal(now); return { windMph: undefined, why: "refused/backoff" }; } }
  /* non-blocking kick: this run uses what is cached, the next uses fresh */
  function kick(o) { try { const f = (o && o.fixture) || {}; if (typeof fetch !== "function") return;
      if (o && o.lg && o.lg.key === "nfl" && f.home && f.away)
        fetchEpa(fetch, new Date(f.start || Date.now()).getUTCFullYear(), f.home, f.away, Date.now()).catch(() => {});
      if (fin(f.lat) && fin(f.lon)) fetchWind(fetch, f.lat, f.lon, f.start, Date.now()).catch(() => {});
    } catch (_e) {} }
  /* alternate ladder: SportyBet-listed legs only (sporty===true), shared
     formula chance + push, price used internally for EV, never shown */
  function bestLadder(mk, model, q, side) { if (!model || !model.honest || !q || typeof AFFormula === "undefined") return null;
    const legs = (Array.isArray(q.ladder) && q.ladder.length ? q.ladder : [q]).filter((l) => l && l.sporty === true && fin(l.line));
    let best = null;
    legs.forEach((leg) => { const paid = Number(side === "OVER" ? leg.overPaid : leg.underPaid);
      if (!(paid > 1)) return;
      const v = AFFormula.view(model.honest, mk, Number(leg.line), model.from);
      const p = (v.side > 0) === (side === "OVER") ? v.p : 1 - v.p - (v.push || 0);
      const ev = p * (paid - 1) - Math.max(0, 1 - p - (v.push || 0));
      if (!best || ev > best.ev) best = { leg, line: Number(leg.line), p, push: v.push || 0, ev,
        why: "Alternate SportyBet-listed line " + leg.line + " chosen by best push-counted EV through the shared formula (price internal, never shown)." }; });
    return best; }
  function settledFrom(picks) { return (Array.isArray(picks) ? picks : []).filter((p) => p && (p.resultStatus === "win" || p.resultStatus === "loss") && fin(p.prob) && Number(p.prob) > 0 && Number(p.prob) < 1)
    .map((p) => { const prob = Number(p.prob), y = p.resultStatus === "win" ? 1 : 0, paid = Number(p.paid) > 1 ? Number(p.paid) : 1.91;
      return { p: prob, y, marketKey: p.marketKey, ev: prob * (paid - 1) - (1 - prob), ret: y ? paid - 1 : -1,
        paidAssumed: !(Number(p.paid) > 1) }; }); }
  /* side-part learning: regression of outcome on side-market lean, shrunk */
  function sidePart(picks) { const rows = settledFrom(picks).filter((r) => ["h1", "tth", "tta"].includes(r.marketKey));
    if (rows.length < 30) return 0;
    let num = 0, den = 0; rows.forEach((r) => { const gap = r.p - 0.5; num += gap * (r.y - 0.5); den += gap * gap; });
    return den ? clamp((num / den) * (rows.length / (rows.length + 200)), 0, 0.6) : 0; }
  function applySidePart(model, part) { if (!model || !model.honest || !(part > 0)) return model;
    const old = model.honest.trust && fin(model.honest.trust.part) ? Number(model.honest.trust.part) : 0;
    const learned = Math.max(old, clamp(part, 0, 0.6));
    if (model.honest.move) ["h1", "tth", "tta"].forEach((mk) => { if (fin(model.honest.move[mk]))
      model.honest.move[mk] *= (1 - learned) / Math.max(0.01, 1 - old); });
    if (model.honest.trust) model.honest.trust.part = learned;
    model.sidePart = learned; return model; }
  function scheduleClosing(fixture, odds, send, now, setTimer) { now = Number(now) || Date.now();
    setTimer = setTimer || ((fn, ms) => setTimeout(fn, ms));
    const start = Number(fixture && fixture.start); if (!Number.isFinite(start) || typeof send !== "function") return [];
    const out = [];
    [["T-60", 60], ["T-15", 15], ["last", 2]].forEach(([slot, min]) => { const at = start - min * 60000;
      if (at <= now) return; /* missed slot never backfilled */
      const key = String((fixture && (fixture.id || fixture.eventId)) || "") + "|" + slot + "|" + start;
      if (scheduled.has(key)) return; scheduled.add(key);
      setTimer(() => { const lines = {}; Object.keys(odds || {}).forEach((mk) => { const q = odds[mk];
          if (q && fin(q.line)) lines[mk] = { line: Number(q.line), sporty: q.sporty === true }; });
        send({ kind: "closing", slot, at: Date.now(), measuredMinutes: Math.round((start - Date.now()) / 60000),
          fixture: { id: (fixture && (fixture.id || fixture.eventId)) || null, start }, lines }); }, at - now);
      out.push({ slot, at }); });
    return out; }
  return { contextFrom, applyContext, epaFromCsv, fetchEpa, windFromNws, fetchWind, kick,
    bestLadder, settledFrom, sidePart, applySidePart, scheduleClosing, cache };
})();
