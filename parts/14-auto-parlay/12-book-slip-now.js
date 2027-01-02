/* PART of index.html. Inside , piece 11 of 15. */
/* Design (owner, 2 Jan 2027, LOCKED #52/#53): single tap SportyBet only, double tap Bangbet only.
   A single tap on Book on SportyBet books SportyBet directly: the code is
   made by the worker from SportyBet catalogue IDs only (main line/market
   only, at most 50); odds are display only and are never sent. SportyBet
   refuses a whole slip for one leg it does not take; that leg is looked
   for, tried on the catalogue main line, left out and named, and the
   others are booked (SlipBook.run). Double-tapping the same button books
   Bangbet only instead (bangCode below); no Bangbet backup is made beside
   a SportyBet code, and no SportyBet code beside a Bangbet one. */
async function postBook(accepted) {
  var legs = accepted.map(function (v) { return { eventId: String(v.book.eventId), marketId: String(v.book.marketId), specifier: String(v.book.specifier), outcomeId: String(v.book.outcomeId) }; });
  var want = accepted.map(function (v) { var k = v.game.best.book; return [String(k.eventId), String(k.marketId), String(k.specifier), String(k.outcomeId)]; });
  var got = legs.map(function (k) { return [k.eventId, k.marketId, k.specifier, k.outcomeId]; });
  if (JSON.stringify(want) !== JSON.stringify(got)) throw new Error("booking payload did not match the validated catalogue legs exactly");
  var lastErr = "", refused = false;
  try {
    var res = await fetchT(bookBaseUrl() + "/sporty/book", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ selections: legs }), cache: "no-store" }, 45000);
    var js = await res.json().catch(function () { return null; });
    var code = js && js.ok && js.data && js.data.shareCode;
    if (res.ok && code) { postBook.dropped = Array.isArray(js.dropped) ? js.dropped : []; return String(code); }
    refused = root.SlipBook.refused(js, res.status);
    lastErr = root.SlipBook.why(js, res.status);
  } catch (e) { lastErr = e && e.message ? e.message : String(e); }
  var err = new Error(lastErr || "booking failed"); err.refused = refused; throw err;
}
async function bookSafe(accepted, skipped, say) {
  try {
    var r = await root.SlipBook.run(accepted, { send: async function (part) { postBook.dropped = []; var c = await postBook(part); return { code: c, dropped: postBook.dropped }; }, name: function (v) { return v.label || legName(v.game); }, sure: function (v) { return v.sure === true; }, others: function (v) { return v.others ? v.others() : []; }, say: function (t) { if (say) say.innerHTML = '<div class="apMuted">' + esc(t) + "</div>"; } });
    r.out.forEach(function (t) { skipped.push(t); }); if (!r.legs.length) throw new Error("SportyBet left out every game; nothing is on a code"); r.moved = root.SlipBook.moved(r.legs, function (v) { return legName(v.game); }); return r;
  } catch (e) { (e && e.out || []).forEach(function (t) { skipped.push(t); }); throw e; }
}
/* one SportyBet code for these legs, kept in Booked codes; same shape the
   split and random codes use. Throws in plain words when no code is made. */
async function sportyCode(legs, label, batch) {
  var skipped = [], r = await bookSafe(legs, skipped, null);
  if (!codesLost.bk) bkLoad(); BK.codes = BK.codes.filter(function (c) { return c.code !== r.code; }); bkSave();
  bkAdd(r.code, label, sortByKickoff(r.legs, function (v) { return v.game; }).map(function (v) { return legLine(v.game); }), batch, skipped, r.moved);
  return { code: r.code, legs: r.legs, out: skipped, moved: r.moved, text: "SportyBet code " + r.code + " holds " + r.legs.length + " of " + legs.length + " game" + (legs.length === 1 ? "" : "s") + ": it is in Booked codes below, ready to enter on SportyBet" };
}
/* Owner 2 Jan 2027 (LOCKED #53): Bangbet code only on a double tap of Book
   on SportyBet. American football is sr:sport:16 (worker/legacy.js SPORT,
   worker/books-sport.js SPORT = 16, and this engine's earlier bangCode).
   The same slip makes the same code: it stands in Booked codes once. */
async function bangCode(legs, label, batch) {
  var r = await root.BangBook.make(legs, { sport: 16, name: function (v) { return legName(v.game); } });
  if (!codesLost.bk) bkLoad(); BK.codes = BK.codes.filter(function (c) { return c.code !== r.code; }); bkSave();
  bkAdd(r.code, label, sortByKickoff(r.legs, function (v) { return v.game; }).map(function (v) { return legLine(v.game); }), batch, r.out, r.moved);
  return { code: r.code, legs: r.legs, out: r.out, moved: r.moved, text: "Bangbet code " + r.code + " holds " + r.legs.length + " of " + legs.length + " game" + (legs.length === 1 ? "" : "s") + (r.checked ? "" : ", not opened again to check") + ": it is in Booked codes below" };
}
function bangHtml(t) { var s = typeof t === "string" ? t : (t && t.text) || ""; return s ? '<div class="apMuted" data-bang="1" style="padding:2px 0">' + esc(s) + "</div>" : ""; }
function sortByKickoff(items, gameOf) {
  return items.map(function (x, i) { var t = startMs(gameOf(x)); return { x: x, i: i, t: isFinite(t) ? t : 9e15 }; })
    .sort(function (a, b) { return (a.t - b.t) || (a.i - b.i); }).map(function (o) { return o.x; });
}
function splitIsCorrect(chunks, total, n) {
  var count = 0, prev = -1, seen = Object.create(null);
  for (var c = 0; c < chunks.length; c++) {
    if (!chunks[c].length || chunks[c].length > n || (c < chunks.length - 1 && chunks[c].length !== n)) return false;
    for (var j = 0; j < chunks[c].length; j++) {
      var g = chunks[c][j].game, t = startMs(g), id = bookIdOf(g) + "|" + (g.best && g.best.book ? g.best.book.marketId + "|" + g.best.book.specifier + "|" + g.best.book.outcomeId : "");
      t = isFinite(t) ? t : 9e15;
      if (t < prev || seen[id]) return false;
      seen[id] = 1; prev = t; count++;
    }
  }
  return count === total;
}
function legLine(g) { return fmtTime(g) + " · " + legName(g) + " — " + marketLabel(g.best, g) + " " + pickLabel(g.best, g); }
function bindCopyBox(el) {
  if (!el || el._bbCopyBound) return; el._bbCopyBound = true;
  el.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-copy]") : null; if (!b) return;
    var code = b.getAttribute("data-copy"), label = "📋 Copy code";
    copyText(code, function (ok) { b.textContent = ok ? "✅ Copied" : "Copy not available"; clearTimeout(b._back); b._back = setTimeout(function () { b.textContent = label; }, 1800); });
  });
}
async function bookSlip(sel, btn, out, expectedKey, mode) {
/* the running booking is remembered here, not in its button: the button is made anew when the list changes */
if (!out) return;
if (ctx.bookBusy) { out.innerHTML = '<div class="apNote">A booking is still running. Wait for its code.</div>'; return; }
if (ctx.multiBusy) { out.innerHTML = '<div class="apNote">A booking is still running. Wait for its code.</div>'; return; }
ctx.bookBusy = true;
try { return await bookSlipNow(sel, btn, out, expectedKey, mode); } finally { ctx.bookBusy = false; var nowBk = $("apBook"); if (nowBk && nowBk !== btn) { nowBk.disabled = false; nowBk.textContent = "🎫 Book on SportyBet"; } }
}
async function bookSlipNow(sel, btn, out, expectedKey, mode) {
  var bangbetOnly = mode === "bangbet", bookName = bangbetOnly ? "Bangbet" : "SportyBet"; /* single tap SportyBet only, double tap Bangbet only (owner 2 Jan 2027, LOCKED #53) */
  if (!out) return;
  var snapshot = Object.freeze((Array.isArray(sel) ? sel : []).slice());
  var snapshotKey = expectedKey || slipSnapshotKey(snapshot);
  if (slipSnapshotKey(makeSlipSnapshot(slipSel())) !== snapshotKey) {
    out.innerHTML = '<div class="apNote">The displayed slip changed before validation. Review it and tap Book again; nothing was submitted.</div>'; return;
  }
  bindCopyBox(out);
  var old = btn ? btn.textContent : ""; if (btn) { btn.disabled = true; btn.textContent = "Validating live lines…"; }
  var pf = preflightLegs(snapshot), skipped = pf.skipped;
  if (!pf.candidates.length) {
    out.innerHTML = '<div class="apNote">Nothing to book: none of the ' + snapshot.length + ' displayed games has a complete, not-started ' + bookName + ' selection.</div>' + skipHtmlOf(skipped);
    if (btn) { btn.disabled = false; btn.textContent = old; }
    return;
  }
  var batch = "";
  out.innerHTML = '<div class="apMuted">Checking current ' + bookName + ' fixture, market, line and outcome for each leg…</div>';
  try {
    var accepted = await validateLegs(pf.candidates, skipped);
    if (slipSnapshotKey(makeSlipSnapshot(slipSel())) !== snapshotKey) {
      out.innerHTML = '<div class="apNote">The displayed slip changed while validation was running. Review it and tap Book again; nothing was submitted.</div>';
      return;
    }
    if (!accepted.length) {
      out.innerHTML = '<div class="apNote">Nothing booked: no displayed game passed the live check.</div>' + skipHtmlOf(skipped);
      return;
    }
    if (accepted.length > 50) { out.innerHTML = '<div class="apNote">One ' + bookName + ' code holds at most 50 games; this slip has ' + accepted.length + '. Use Split into codes.</div>' + skipHtmlOf(skipped); return; }
    btn && (btn.textContent = "Booking " + accepted.length + " valid leg" + (accepted.length === 1 ? "" : "s") + " on " + bookName + "…");
    batch = "b" + Date.now() + "_" + (++bkBatchSeq);
    var booked = bangbetOnly ? await bangCode(accepted, "Bangbet code", batch) : await sportyCode(accepted, "SportyBet booking code", batch);
    out.innerHTML = '<div class="apMuted" style="padding:4px 0">Booked on ' + bookName + ' · ' + booked.legs.length + " leg" + (booked.legs.length === 1 ? "" : "s") + (skipped.length ? " · " + skipped.length + " skipped" : "") + " · code is in Booked codes below</div>" + movedHtmlOf(booked.moved) + skipHtmlOf(skipped);
  } catch (e) {
    (e && Array.isArray(e.out) ? e.out : []).forEach(function (x) { if (skipped.indexOf(x) < 0) skipped.push(x); });
    out.innerHTML = '<div class="apNote" style="color:#d92d2a">Could not book on ' + bookName + ": " + esc(e && e.message ? e.message : e) + "</div>" + skipHtmlOf(skipped);
  } finally { if (btn) { btn.disabled = false; btn.textContent = old; } }
}
var BK = { codes: [] }, BK_KEY = "AF_AP_BOOKINGS_V1", BK_MAX = 60, bkBatchSeq = 0;
function bkClean(c) {
  var strs = function (v) { return Array.isArray(v) ? v.filter(function (x) { return typeof x === "string"; }).slice(0, 51) : []; };
  return { code: c.code, ts: Number.isFinite(Number(c.ts)) ? Number(c.ts) : 0, batch: typeof c.batch === "string" && c.batch ? c.batch : String(c.ts || ""), label: typeof c.label === "string" ? c.label : "Booking code", legs: strs(c.legs), out: strs(c.out), moved: strs(c.moved) };
}
