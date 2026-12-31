/* PART of index.html. */
/* Batch 5 context (owner approved): last-5 EPA/pace/QB/weather/venue/rest/
   travel small capped live terms, unknown = no term + wider. Free sources:
   nflverse CC-BY, NWS free, CFBD free key (adapter disabled, no key invented).
   Coefficients placeholders, auto-demotable. */
const AFBatch5 = (() => {
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function terms(c){ c=c||{}; const why=[], unknown=[]; let dt=0, dd=0, widen=0;
    const add=(k,v,cap,label)=>{ if(c[k]===undefined||c[k]===null){unknown.push(k);widen+=0.01;return;}
      const x=clamp(v,-cap,cap); if(k==="epaDiff"||k==="qbOut"||k==="restDiff"||k==="travelKm") dd+=x; else dt+=x;
      if(Math.abs(x)>0.001) why.push(label); };
    add("epaDiff",(Number(c.epaDiff)||0)*8,2.0,"last-5 EPA edge");
    add("paceDiff",(Number(c.paceDiff)||0)*0.3,1.5,"pace");
    add("qbOut",c.qbOut?-2.2:0,2.2,"starting QB out");
    if(c.dome){ why.push("dome: wind term off"); }
    else add("windMph",-Math.max(0,(Number(c.windMph)||0)-10)*0.08,1.6,"wind lowers total");
    add("restDiff",(Number(c.restDiff)||0)*0.15,1.0,"rest edge");
    add("travelKm",-(Number(c.travelKm)||0)/3000,0.8,"travel");
    dt=clamp(dt,-4.5,4.5); dd=clamp(dd,-4.5,4.5);
    return { dt, dd, why, unknown, widen };
  }
  function adapters(cfg){ cfg=cfg||{}; return {
    nflverse:{ enabled:true, licence:"CC-BY (FTN CC-BY-SA isolated)", budget:"nightly bulk" },
    nws:{ enabled:true, licence:"free, any purpose", budget:"cached venue forecast" },
    cfbd:{ enabled:!!cfg.cfbdKey, why:cfg.cfbdKey?"":"no_key", licence:"free 1000/mo bulk, signup needed" },
    oddsApi:{ enabled:!!cfg.oddsKey, why:cfg.oddsKey?"":"no_key", licence:"free 500 credits/mo sparse closing" } }; }
  function guard(o){ o=Object.assign({dailyCap:240,spacingMs:60000,ttlMs:3600000},o||{});
    let calls=0,last=-Infinity,backoffUntil=0,refusals=0;
    return { shouldCall(now,cacheAt){ if(cacheAt&&now-cacheAt<o.ttlMs)return{call:false,why:"cache"};
        if(now<backoffUntil)return{call:false,why:"backoff",retryAt:backoffUntil};
        if(calls>=o.dailyCap)return{call:false,why:"budget"};
        if(now-last<o.spacingMs)return{call:false,why:"spacing"};
        return{call:true,why:"stale"}; },
      recordCall(now){calls++;last=now;},
      recordRefusal(now){refusals++;backoffUntil=now+Math.min(21600000,900000*Math.pow(2,refusals-1));} }; }
  function apply(rows,o){ o=o||{}; const t=terms(o.context||{});
    (rows||[]).forEach(r=>{ if(!r)return; r.context=t; r.widen=(r.widen||0)+t.widen;
      if(t.why.length) r.reason=String(r.reason||"")+" Context: "+t.why.join(", ")+" (capped, placeholder).";
      if(t.unknown.length) r.reason=String(r.reason||"")+" Unknown context widens interval."; });
    return rows; }
  return { terms, adapters, guard, apply };
})();
