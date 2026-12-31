/* PART of index.html. Inside , piece 8 of 15. */
async function runLoop(fresh) {
  if (ctx.running) return;
  ctx.running = true; ctx.want = true; S.run.forgot = 0; ctx.lastErr = "";
  var dk = dayKeyOf(S.cfg.day), inflight = {};
  scopeGames(dk).forEach(function (g) { if (g && g.status === "projection") { g.status = "pending"; g.prediction = null; delete g.projections; } });
  if (fresh) {
    S.run.discovered = {};
    scopeGames(dk).forEach(function (g) { if (["error", "nodata", "noline", "gone"].indexOf(g.status) >= 0 || (g.status === "noplay" && !(Date.now() - Number(g.at) < AF_SAVED_MAX_AGE_MS))) { g.status = "pending"; g.err = ""; g.errorDetail = ""; g.diagnostic = null; delete g.prediction; } });
  }
  S.run.active = true; save(); render(); acquireWake(); apIntentSet();
  try {
    for (var i = 0; i < S.cfg.leagues.length && ctx.want; i++) {
      var lg = S.cfg.leagues[i], dkey = lg + "|" + dk;
      if (S.run.discovered[dkey]) continue;
      try { var turn = ctx.clears; await discover(lg, dk); if (turn === ctx.clears) S.run.discovered[dkey] = 1; }
      catch (e) { S.run.info[dkey] = { n: 0, fresh: 0, err: String(e && e.message || e).slice(0, 100), at: Date.now() }; ctx.lastErr = (ctx.lastErr ? ctx.lastErr + "; " : "") + "Games of " + leagueLabel(lg) + " could not be loaded, tap Predict again"; }
      save(); render();
    }
    if (ctx.want) { try { await Promise.race([pullSavedPredictions(false), sleep(2500)]); } catch (_eSv) {} }
    if (ctx.want) { try { await recheckSaved(dk); } catch (eRc) { ctx.checking = false; } save(); render(); }
    var lane = async function () {
      for (;;) {
        if (!ctx.want) break;
        var g = pendingFor(dk).filter(function (x) { return !inflight[x.key]; })[0]; if (!g) break;
        inflight[g.key] = 1;
        var turns = "";
        try {
          turns = await predictOne(g);
          if (ctx.want && g.status === "error" && g.diagnostic && g.diagnostic.retryable === true) {
            g.status = "pending"; g.retryCount = Number(g.retryCount || 0) + 1; g.retryAt = Date.now();
            g.err = "Temporary SportyBet failure; retrying once…"; save(); render();
            if (ctx.want) turns = await predictOne(g);
          }
        } catch (e) { setErr(g, e && e.message || e, afDiagnostic("autop-predict-exception", String(e && e.message || e), /timeout|network|HTTP (408|429|5\d\d)/i.test(String(e && e.message || e)))); }
        delete inflight[g.key];
        if (g.status === "pending" && ctx.want && turns !== "again") { g.status = "error"; g.err = g.err || "Skipped"; }
        save(); render();
        await tick();
      }
    };
    await Promise.all([lane(), lane(), lane(), lane(), lane(), lane()]);
  } finally {
    var finished = ctx.want;
    ctx.running = false; if (S.run.forgot) S.games = {}; ctx.want = false; S.run.active = false; apIntentClear(); save(); releaseWake(); render();
    if (finished) { try { apNotifyDone(); } catch (eN) {} }
  }
}
function pauseRun() { ctx.want = false; S.run.active = false; apIntentClear(); save(); render(); }
function counts(dk) {
    var c = { total: 0, play: 0, noplay: 0, nodata: 0, noline: 0, error: 0, pending: 0, gone: 0, leans: 0 };
    scopeGames(dk).forEach(function (g) {
      c.total++; if (c[g.status] != null) c[g.status]++;
    });
     
    return c;
  }
