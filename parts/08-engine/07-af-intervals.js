/* PART of index.html. */
/* Batch 3 intervals (owner approved): 80% interval, grade/LOCK/rank on lower
   end, reachable grades. Main line only (owner, 1 Jan 2027): no alternate
   listed/low line is ever chosen. Coefficients placeholders until settled
   evidence fits them. */
const AFBatch3 = (() => {
  const Z=1.2816, clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function interval(p,o){ o=o||{}; p=clamp(Number(p)||0.5,0.01,0.99);
    const nEff=Number(o.nEff)||10;
    let sig=Number(o.sig)|| (0.09/Math.sqrt(Math.max(1,nEff)/10));
    if (nEff<10) sig+=0.10; /* thin widening placeholder */
    if (o.widen) sig+=Number(o.widen);
    return { q:p, qLo:clamp(p-Z*sig,0.01,0.99), qHi:clamp(p+Z*sig,0.01,0.99), nEff, sig };
  }
  const grade=(qLo)=> qLo>=0.57?"A":qLo>=0.54?"B":"C"; /* reachable under trust caps */
  function apply(rows,o){ o=o||{};
    const nEff=Math.min((o.gH||[]).length||5,(o.gA||[]).length||5)*8;
    (rows||[]).forEach(r=>{ if(!r||!Number.isFinite(r.pSide))return;
      const iv=interval(r.pSide,{nEff,widen:r.widen});
      r.qLo=iv.qLo; r.qHi=iv.qHi; r.nEff=iv.nEff;
      if(r.pick&&r.pick!=="NO PLAY"){ r.grade=grade(iv.qLo);
        r.reason=String(r.reason||"")+" Chance "+Math.round(r.pSide*100)+"%, range "+Math.round(iv.qLo*100)+"-"+Math.round(iv.qHi*100)+"% (80% interval, grade on lower end)."; }
    }); return rows; }
  return { interval, grade, apply };
})();
