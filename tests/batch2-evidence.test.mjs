import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass=0, fail=0; const ok=(n,c,d)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n+(d!==undefined?" | "+JSON.stringify(d).slice(0,300):"")); } };
function load(file, name, extra={}) { const ctx={window:{}, console, ...extra}; vm.createContext(ctx); return vm.runInContext(read(file)+"\n"+name+";", ctx); }

const E=load("parts/08-engine/06-af-evidence.js","AFEvidence"); const now=1800000000000;
const rec=E.record({fixture:{id:"g1",home:"A",away:"B",start:now+3600000},lg:{key:"nfl"},rows:[{marketKey:"ft",line:44.5,pick:"OVER 44.5",pSide:0.56,qLo:0.52,qHi:0.6,paid:1.91,bookable:true,priceReceipt:{book:"sportybet",quoteAt:now}}]},now);
ok("record has id hash", !!rec.id && rec.rows.length===1);
ok("no price value stored", !JSON.stringify(rec).includes("1.91"),rec);
ok("receipt validated", E.validateReceipt(rec.rows[0].receipt).ok);
ok("bad receipt rejected", !E.validateReceipt({book:"x"}).ok);
ok("closing slots", JSON.stringify(E.closingSlots(now+3600000,now).map(s=>s.slot))===JSON.stringify(["T-60","T-15","last"]));
ok("missed slot never backfilled", E.closingSlots(now+10*60000,now).find(s=>s.slot==="T-60").missed===true);
ok("identity canonical", E.identity({homeEspn:"1",awayEspn:"2"}).home==="espn:1");
ok("identity conflict quarantine", E.identity({homeEspn:"1",homeBook:"9"}).quarantine===true);
ok("retention", E.RETENTION.predictions===730&&E.RETENTION.coverage===400);
ok("coverage counts", E.coverage([rec]).picks===1);
const w=read("worker/evidence.js"); ok("worker evidence append-only CAS", /appendOnly|compareAndSwap|if-none-match/i.test(w));
ok("worker closing module", /T-60/.test(read("worker/closing.js")));
ok("worker registry module", /quarantine/.test(read("worker/registry.js")));
ok("route wired lock first", /evidence\/v2/.test(read("worker/af-worker-01.js")));
console.log(`batch2: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
