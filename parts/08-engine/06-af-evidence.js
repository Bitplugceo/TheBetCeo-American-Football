/* PART of index.html. */
/* Batch 2 evidence (owner approved): immutable content-addressed prediction
   records, no price value stored, receipt validation, closing T-60/T-15/last
   measured, missed never backfilled, identity quarantine, retention. */
const AFEvidence = (() => {
  const RETENTION = { predictions:730, closing:730, coverage:400 };
  const hash = (s) => { let h=2166136261>>>0; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;} return h.toString(36); };
  function identity(f) { f=f||{};
    const home = f.homeEspn ? "espn:"+f.homeEspn : f.home ? "name:"+String(f.home).toLowerCase() : null;
    const away = f.awayEspn ? "espn:"+f.awayEspn : f.away ? "name:"+String(f.away).toLowerCase() : null;
    const quarantine = !!(f.homeBook && f.homeEspn && String(f.homeBook)!==String(f.homeEspn));
    return { home, away, quarantine };
  }
  const validateReceipt = (r) => (!r || !r.book || !(Number(r.quoteAt)>0))
    ? { ok:false, why:"receipt needs book and quote time" } : { ok:true };
  function record(o, now) { o=o||{}; now=Number(now)||Date.now();
    const rows=(o.rows||[]).map(r=>({ marketKey:r.marketKey, line:r.line, pick:r.pick,
      p:r.pSide, qLo:r.qLo??null, qHi:r.qHi??null, bookable:r.bookable===true,
      receipt:r.priceReceipt?{book:r.priceReceipt.book,quoteAt:r.priceReceipt.quoteAt}:null }));
    const body={ at:now, fixture:o.fixture?{id:o.fixture.id||null,start:o.fixture.start||null}:null,
      league:o.lg?o.lg.key:null, identity:identity(o.fixture), rows };
    return Object.assign({ id:hash(JSON.stringify(body)) }, body);
  }
  function closingSlots(start, now) {
    return [["T-60",60],["T-15",15],["last",2]].map(([slot,min])=>{
      const at=Number(start)-min*60000;
      return { slot, at, missed: Number(now)>at+5*60000, measuredMinutes: Math.round((Number(start)-Number(now))/60000) };
    });
  }
  const coverage = (recs) => ({ records:(recs||[]).length,
    picks:(recs||[]).reduce((n,r)=>n+(r.rows||[]).filter(x=>x.pick&&x.pick!=="NO PLAY").length,0) });
  function send(rec) { try { if (typeof fetch==="function" && typeof AF_WORKER_URL!=="undefined")
    fetch(AF_WORKER_URL+(rec&&rec.kind==="closing"?"/evidence/v2/closing":"/evidence/v2/predictions"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(rec),signal:AbortSignal.timeout(15000)}).catch(()=>{}); } catch(_e){} }
  return { RETENTION, identity, validateReceipt, record, closingSlots, coverage, send };
})();
