/* PART of index.html. Inside , piece 8 of 15. */
var _wakeGen = 0, _wakeP = null;
function acquireWake() {
  if (!navigator.wakeLock || ctx.wake) return Promise.resolve();
  if (_wakeP && _wakeP.gen === _wakeGen) return _wakeP; /* one that was let go in the meantime does not count */
  var gen = _wakeGen, own = _wakeP = navigator.wakeLock.request("screen").then(function (s) {
    if (_wakeP === own) _wakeP = null;
    if (gen !== _wakeGen) { try { s.release(); } catch (e) {} return; }
    ctx.wake = s; s.addEventListener && s.addEventListener("release", function () { if (ctx.wake === s) ctx.wake = null; });
  }, function () { if (_wakeP === own) _wakeP = null; });
  own.gen = gen; return own;
}
function releaseWake() { _wakeGen++; var w = ctx.wake; ctx.wake = null; try { if (w) w.release(); } catch (e) {} }
var AP_RECHECK_MS = 3 * 60000;
function sigOfData(ln) {
  try {
    if (!ln || ln.err) return null;
    var out = {}, n = 0;
    AF_ACTIVE_MARKETS.forEach(function (k) { var o = ln[k]; if (o && isFinite(Number(o.line))) { out[k] = [Number(o.line)]; n++; } });
    return n ? out : null;
  } catch (e) { return null; }
}
function sigChanged(a, b) {
    if (!a || !b) return false;
    var keys = {}; Object.keys(a).concat(Object.keys(b)).forEach(function (k) { keys[k] = 1; });
    return Object.keys(keys).some(function (k) {
      var x = a[k], y = b[k];
      if (!x || !y) return true;
      return x[0] !== y[0];
    });
  }
async function recheckSaved(dk) {
  var now = Date.now(), todo = [], reBook = 0;
  scopeGames(dk).forEach(function (g) {
    if (!g || (g.status !== "play" && g.status !== "noplay") || hasStarted(g)) return;
    if (g.status === "play" && g.best && !g.best.book && !g.bkTried) { g.status = "pending"; g.bkTried = 1; reBook++; return; }
    if (g.chk > 0 && now - g.chk < AP_RECHECK_MS) return;
    todo.push(g);
  });
  var st = ctx.check = { total: todo.length, done: 0, changed: 0, failed: 0, rebook: reBook };
  if (!todo.length) { ctx.chkDay = dayKeyOf(S.cfg.day); ctx.chkNote = [reBook ? reBook + " older play" + (reBook === 1 ? "" : "s") + " re-run once for booking" : ""].filter(Boolean).join(" · "); return; }
  ctx.checking = true;
  var idx = 0, streak = 0;
  async function lane() {
    while (ctx.want && idx < todo.length && streak < 8) {
      var g = todo[idx++];
      try {
        var id = g.sbId || g.value;
        if (!id) { st.done++; continue; }
        var ln = await withTimeout(getLines({ eventId: id, sportyBetIds: g.sportyBetIds || [id], bookEventId: g.bookEventId || g.sourceEventId || id, home: g.home, away: g.away, start: startMs(g), lk: g.league, espnId: g.espnId || "", homeEspn: g.homeEspn || "", awayEspn: g.awayEspn || "", ns: !!g.ns, fixtureSource: g.fixtureSource }, false, g.verifiedEvent || null), 15000);
        var okLn = ln && ln !== "__timeout__" && !ln.err ? ln : null;
        if (!okLn) { st.failed++; if (g.sbId) streak++; st.done++; continue; }
        var sig = sigOfData(okLn);
        streak = 0;
        g.chk = Date.now();
        if (!sig) {
          if (g.sig) { g.sig = null; g.status = "pending"; g.err = ""; g.prediction = null; st.changed++; }
        } else if (!g.sig) {
          g.sig = sig; if (!g.sbId) g.sbId = String(id);
        } else if (sigChanged(g.sig, sig)) { g.status = "pending"; g.err = ""; g.prediction = null; st.changed++; }
      } catch (e) { st.failed++; if (g.sbId) streak++; }
      st.done++;
      if (st.done % 4 === 0) { try { render(); } catch (e2) {} }
    }
  }
  try { await Promise.all([lane(), lane(), lane(), lane()]); }
  finally { ctx.checking = false; }
  var parts = [];
  if (st.changed) parts.push(st.changed + " re-predicted (line changed)");
  if (reBook) parts.push(reBook + " older play" + (reBook === 1 ? "" : "s") + " re-run once for booking");
  if (st.failed) parts.push(st.failed + " not checked");
  ctx.chkDay = dayKeyOf(S.cfg.day); ctx.chkNote = parts.join(" · ");
}
