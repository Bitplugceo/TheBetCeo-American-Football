import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass=0, fail=0; const ok=(n,c,d)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n+(d!==undefined?" | "+JSON.stringify(d).slice(0,300):"")); } };
function load(file, name, extra={}) { const ctx={window:{}, console, ...extra}; vm.createContext(ctx); return vm.runInContext(read(file)+"\n"+name+";", ctx); }

const X=load("parts/08-engine/09-af-context.js","AFBatch5");
const t=X.terms({epaDiff:0.1,paceDiff:2,qbOut:true,windMph:20,restDiff:3,travelKm:3000,dome:false});
ok("terms capped combined", Math.abs(t.dt)<=0.45*10&&Math.abs(t.dd)<=4.5,t);
ok("unknown no term wider", X.terms({}).unknown.length>0&&X.terms({}).widen>0);
ok("dome kills wind", X.terms({windMph:30,dome:true}).why.join(" ").match(/dome/i)!==null);
ok("qb capped", Math.abs(X.terms({qbOut:true}).dd)<=2.2);
const a=X.adapters({}); ok("CFBD disabled no key invented", a.cfbd.enabled===false&&a.cfbd.why==="no_key");
ok("nflverse free labelled", /CC-BY/.test(a.nflverse.licence));
ok("NWS free", a.nws.enabled===true);
ok("budget degrade", X.guard({dailyCap:1}).shouldCall(Date.now(),0).call===true);
const rows=[{marketKey:"ft",line:44.5,pick:"OVER 44.5",pSide:0.56,reason:"x"}];
X.apply(rows,{context:{windMph:20}}); ok("context why on row", /wind/i.test(rows[0].reason),rows[0]);
console.log(`batch5: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
