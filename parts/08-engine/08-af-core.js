/* PART of index.html. */
/* Batch 4 core (owner approved): de-vigged market prior, trust clamped,
   side-market part learned bounded, blend no cliff, unknown-team bridge,
   key-number push, demotion judge (proof governs demotion, not first serving). */
const AFBatch4 = (() => {
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function devig(over,under){ const a=1/(Number(over)||2), b=1/(Number(under)||2), s=a+b;
    return { over:a/s, under:b/s, vig:s-1 }; }
  const clampTrust=(t)=>clamp(Number.isFinite(Number(t))?Number(t):0,0,0.6);
  function partTrust(rows){ if(!rows||!rows.length) return 0;
    let num=0,den=0; rows.forEach(r=>{num+=r.gap*r.result;den+=r.gap*r.gap;});
    return den?clamp(num/den,0,0.6):0; }
  const sideProb=(base,bookLine,modelLine,part)=>clamp(base + clampTrust(part)*(Number(bookLine)-Number(modelLine))*0.05,0.05,0.95);
  const blend=(ours,book,w)=> Number(book)+clampTrust(w)*(Number(ours)-Number(book));
  const bridge=(league)=>({ sigma: league==="ncaaf"?0.09:0.06, offset:-0.18, label:"placeholder bridge, unknown team = league average widened" });
  const KEY={3:0.15,7:0.09,2:0.05,4:0.05,6:0.06,10:0.06,14:0.04};
  const pushProb=(margin)=>KEY[Math.abs(Math.round(Number(margin)))]||0.02;
  function demoteJudge(rows){ const n=(rows||[]).length;
    if(n<100) return { demote:false, why:"thin evidence keeps serving" };
    const m=rows.reduce((s,r)=>s+r.d,0)/n;
    const sd=Math.sqrt(rows.reduce((s,r)=>s+(r.d-m)*(r.d-m),0)/Math.max(1,n-1));
    const se=sd/Math.sqrt(n)||1e-9;
    return { demote: m>Math.max(2*se,0.002), mean:m, se };
  }
  function apply(rows,o){ (rows||[]).forEach(r=>{ if(!r)return;
    if(Number.isFinite(r.overPaid)&&Number.isFinite(r.underPaid)) r.marketPrior=devig(r.overPaid,r.underPaid).over;
    r.trustClamped=clampTrust(r.trust);
  }); return rows; }
  return { devig, clampTrust, partTrust, sideProb, blend, bridge, pushProb, demoteJudge, apply };
})();
