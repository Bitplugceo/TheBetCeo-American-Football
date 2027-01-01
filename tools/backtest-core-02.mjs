/* Split part 2 of 2 of tools/backtest-core.mjs (maximum-split pilot; behaviour unchanged). */
import { prepare, follow, DAY } from "./ratings-core.mjs";
import { scoreboard, newCalls, call } from "./scoreboard.mjs";
import { BOOKED, FORM, HONEST, K, KEEP, LATER_FROM, MIN_GAMES, MOVED, NEED_PCT, OLD, P0, PICKS, S, SIDES, WAYS, decideOld, edgePctOf, formOk, judge, lastFive, lists, metOk, newBook, newSaid, plain, rate, truster } from "./backtest-core-01.mjs";
/* one league; part of parts: the share of its games that this thread judges */
export function replay(file, lines, part = 0, parts = 1, each = null) {
  const lk = file.lk, P = prepare(file), K0 = follow(P), raw = new Map(file.games.map((g) => [g[0], g])), L = lists(file, P.wait), board = scoreboard(K, S), loss = new Float64Array(K * S), miss = new Float64Array(K * S), book = newBook(), said = newSaid(), calls = [0, 1].map(() => WAYS.slice(0, 2).map(() => BOOKED.map(newCalls))), out = { games: P.rows.length, judged: 0, app: 0, first: 0, last: 0, cells: board.cells, book, said, calls };
  /* the trust of the day: learnt from every game that was over by then */
  const T = truster(), open = []; let n = -1, done = 0; const linesOf = (id) => { const l = lines && lines.games[id], a = l && l[1], b = l && l[2]; return [b && b[0] !== null && b[1] !== null ? { ft: b[1], hcp: -b[0] } : null, a && a[0] !== null && a[1] !== null ? { ft: a[1], hcp: -a[0] } : null]; };
  for (const p of P.rows) {
    n++; const rated = K0.until(p.t), g = raw.get(p.id); L.until(p.t);
    for (; done < open.length && open[done].t + P.wait <= p.t; done++) { const o = open[done]; o.at.forEach((l, w) => { if (l) { T.learn("t", w, o.x.t - l.ft, o.y[0] - l.ft); T.learn("d", w, o.x.d - l.hcp, o.y[1] - l.hcp); } }); }
    if (!p.small && rated && K0.games(p) >= MIN_GAMES) { const at = linesOf(p.id); if (at[0] || at[1]) open.push({ t: p.t, x: K0.rate(p), y: p.y, at }); }
    if (Math.floor(p.t / (7 * DAY)) % parts !== part || p.small || !rated || K0.games(p) < MIN_GAMES) continue; const [far, near] = linesOf(p.id); if (!near) continue;
    const N = L.numbers(p.t), any = L.at(g, 1e9), five = N.n >= OLD.minLeagueGames ? lastFive(N, any.gH, any.gA, p.neutral) : null; if (!five || any.gH.length < 5 || any.gA.length < 5) continue;
    const own = K0.rate(p), M = K0.M, real = { h: g[6], a: g[7], T: g[6] + g[7], D: g[6] - g[7], half: g[10][0] + g[10][1] + g[11][0] + g[11][1] }, block = p.t >= LATER_FROM ? 1 : 0, now = { [lk]: T.all(), part: F.TRUST.part };
    const mine = F.scores(lk, own.t, own.d), made = [mine, F.scores(lk, five.t, five.d), F.scores(lk, M[0].base, p.neutral ? 0 : M[1].base), F.scores(lk, near.ft, near.hcp), F.honest(lk, own, near, 0, now)]; made.forEach((m, s) => judge(m, real, loss, miss, s)); board.add(Math.floor(p.t / (7 * DAY)), block, loss, miss); out.judged++;
    const own120 = L.at(g, KEEP), app = own120.gH.length >= 5 && own120.gA.length >= 5 ? lastFive(N, own120.gH, own120.gA, p.neutral) : null; if (app) out.app++; const met = L.met(g), two = (a, b) => [any.gH.map(a), any.gA.map(b)];
    const form = { ft: two((x) => x.pf + x.pa, (x) => x.pf + x.pa), hcp: two((x) => x.pf - x.pa, (x) => x.pa - x.pf), tth: two((x) => x.pf, (x) => x.pa), tta: two((x) => x.pa, (x) => x.pf) }, old = { ft: met.map((y) => y.t), hcp: met.map((y) => y.d), tth: met.map((y) => (y.t + y.d) / 2), tta: met.map((y) => (y.t - y.d) / 2) };
    const value = { ft: real.T, hcp: real.D, tth: real.h, tta: real.a }, who = { app, five, own }, put = (c, v, line, side) => { c[0]++; if (v === line) c[2]++; else if ((v - line) * side > 0) c[1]++; };
    [far, near].forEach((at, w) => {
      if (!at) return; const his = F.honest(lk, null, at, 0, now), all = Object.assign({}, at);
      /* the old lines hold no line for one side's points: there it is the .5 line that his total and handicap call the most even one */
      for (const mk of SIDES) all[mk] = Math.floor(F.lineAt(his, mk, 0.5, mk === "tth" ? (at.ft + at.hcp) / 2 : (at.ft - at.hcp) / 2)) + 0.5; const m = F.honest(lk, own, all, w ? 0 : 96, now);
      BOOKED.concat(SIDES).forEach((mk, k) => {
        const side0 = k >= BOOKED.length, line = all[mk], v = value[mk];
        if (!side0) PICKS.forEach((q, i) => { const x = who[q[1]]; if (!x) return; const side = decideOld(FORM, lk, mk, { mu: x[mk === "ft" ? "t" : "d"], over: q[2] === "app" ? plain(x[mk === "ft" ? "t" : "d"], mk === "ft" ? N.sdTotal : N.sdMargin) : (y) => F.over(mine, mk, y) }, line, form[mk], old[mk], q[3]); if (side) put(book[i][k][w][block], v, line, side); });
        const V = F.view(m, mk, line), edgeOk = edgePctOf(lk, mk, V.edge, line) >= NEED_PCT[lk][mk]; HONEST.forEach(([lo, what], i) => { if ((lo === "edge" ? edgeOk : V.p >= lo) && !(what.cap && V.far > what.cap) && !(what.form && !formOk(FORM, form[mk], line, V.side)) && !(what.met && !(what.met === "totals" && mk === "hcp") && !metOk(old[mk], line, V.side))) put(book[PICKS.length + i][k][w][block], v, line, V.side); });
        if (edgeOk && !(V.far > P0.cap)) MOVED.forEach((by, i) => { const l = line - V.side * by, o = F.honestOver(m, mk, l); if (v !== l) call(said[i][w][block], V.side > 0 ? o : 1 - o, (v - l) * V.side > 0); });
        if (w === 1 && !side0) [mine, made[1]].forEach((x, i) => { const o = F.over(x, mk, line); if (v !== line) call(calls[block][i][k], Math.max(o, 1 - o), (v > line) === (o >= 0.5)); });
      });
    });
    out.first = out.first || p.t; out.last = p.t; if (each) each({ g, p, own, five, app, real, near, far, block });
  }
  out.trust = T.all(); board.done(); return out;
}
