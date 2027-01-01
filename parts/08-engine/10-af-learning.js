/* PART of index.html. */
/* Batch 6 learning (owner approved): one calibration stack hierarchical
   shrunk, league monitor, parlay joint copula, learner honesty/kill,
   brain proof-gated, drift/rollback/storage. Identity/zero until evidence. */
const AFBatch6 = (() => {
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const logit=p=>Math.log(clamp(p,0.01,0.99)/(1-clamp(p,0.01,0.99)));
  const sig=x=>1/(1+Math.exp(-x));
  function fitCalibration(rows){ rows=rows||[]; const n=rows.length;
    if(n<50) return { a:0,b:1,n,identity:true };
    const mp=rows.reduce((s,r)=>s+r.p,0)/n, my=rows.reduce((s,r)=>s+r.y,0)/n;
    const shrink=n/(n+200);
    return { a:clamp((logit(my)-logit(mp))*shrink,-0.4,0.4), b:1, n, identity:false }; }
  const calibrate=(p,cal)=>{ const c=cal||{a:0,b:1};
    return clamp(p+clamp(sig(c.a+c.b*logit(p))-p,-0.08,0.08),0.01,0.99); };
  function leagueMonitor(rows){ const n=(rows||[]).length;
    if(n<50) return { state:"probation", n };
    const mp=rows.reduce((s,r)=>s+r.p,0)/n, my=rows.reduce((s,r)=>s+r.y,0)/n;
    return { state:(mp-my)>0.08?"paused":"live", n, gap:mp-my }; }
  function joint(ps,meta){ const base=(ps||[]).reduce((s,p)=>s*p,1);
    let rho=0.02; meta=meta||[];
    for(let i=0;i<meta.length;i++)for(let j=i+1;j<meta.length;j++)
      if(meta[i].league===meta[j].league) rho=Math.max(rho,meta[i].market===meta[j].market?0.18:0.08);
    return clamp(base*(1+rho),0,1); }
  const honesty=(o)=>{ o=o||{}; if(o.kill) return { live:0, label:"OFF (kill switch stops all learners)" };
    const live=(o.live||[]).length; return { live, label:live?"LIVE":"TESTING" }; };
  const brainGate=(rows)=>({ serve:(rows||[]).length>=300, label:(rows||[]).length>=300?"Brain LIVE (proof bar)":"Brain OFF" });
  function drift(rows){ const n=(rows||[]).length; if(n<100) return { alarm:false,n };
    const gap=rows.reduce((s,r)=>s+(r.p-r.y),0)/n; return { alarm:Math.abs(gap)>0.08, gap, n }; }
  const storageBudget=(bytes)=>({ alarm:Number(bytes)>0.7*10e9, cap:"R2 free 10GB, overage unverified", used:Number(bytes)||0 });
  function apply(rows,o){ o=o||{}; const cal=fitCalibration(o.settled||[]);
    (rows||[]).forEach(r=>{ if(!r||!Number.isFinite(r.pSide))return;
      r.pCal=calibrate(r.pSide,cal);
      if(r.pick&&r.pick!=="NO PLAY"&&!cal.identity&&r.pCal<=0.5){ r.blockedPick=r.pick; r.pick="NO PLAY"; r.grade="NaN";
        r.reason="No pick: calibration on settled rows puts the chance below the playing floor. "+(r.reason||""); }
    }); return rows; }
  return { fitCalibration, calibrate, leagueMonitor, joint, honesty, brainGate, drift, storageBudget, apply };
})();
