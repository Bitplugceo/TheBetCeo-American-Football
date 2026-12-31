/* LOCKED #49 */
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass=0, fail=0; const ok=(n,c,d)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n+(d!==undefined?" | "+JSON.stringify(d).slice(0,300):"")); } };
function load(file, name, extra={}) { const ctx={window:{}, console, ...extra}; vm.createContext(ctx); return vm.runInContext(read(file)+"\n"+name+";", ctx); }

const B=load("parts/08-engine/05-af-batch1.js","AFBatch1"); const now=1800000000000;
ok("NFL in scope", B.scope({key:"nfl",name:"USA - NFL"}).ok);
ok("FBS in scope", B.scope({key:"ncaaf",name:"USA - NCAA"}).ok);
ok("CFL out", !B.scope({key:"cfl",name:"Canada CFL"}).ok);
ok("unknown out", !B.scope({key:"x",name:"Mystery"}).ok);
ok("exhibition out", !B.scope({key:"nfl",name:"NFL Exhibition"}).ok);
ok("winner never played", B.playableMarket("winner")===false && B.playableMarket("ft")===true);
ok("quarter line recognised", B.isQuarter(44.25)&&B.isQuarter(44.75)&&!B.isQuarter(44.5));
ok("quarter push half of integer push", Math.abs(B.quarterPush(44.25,0.08)-0.04)<1e-9);
ok("push-counted EV", Math.abs(B.ev(0.55,0.04,1.91)-(0.55*0.91-0.41))<1e-9, B.ev(0.55,0.04,1.91));
ok("bounds impossible ft", !B.lineSane("ft",150) && B.lineSane("ft",44.5) && !B.lineSane("hcp",60));
ok("freshness >90 no play", B.freshness(now-91*60000,now).ok===false);
ok("freshness 30-90 bigger edge", B.freshness(now-45*60000,now).extraEdge>0);
ok("freshness future no play", B.freshness(now+10*60000,now).ok===false);
ok("verified alone earned", B.verifiedGate({line:44.5,others:[]}).ok);
ok("verified within1 earned", B.verifiedGate({line:44.5,others:[45.5]}).ok);
ok("verified far all no play", !B.verifiedGate({line:44.5,others:[50.5,51.5]}).ok);
ok("verified mid widens", B.verifiedGate({line:44.5,others:[46.5]}).widen>0);
const rows=[{marketKey:"ft",line:44.5,pick:"OVER 44.5",grade:"A",paid:1.91,pSide:0.56,pPush:0,bookable:null,reason:"x"}];
B.apply(rows,{lg:{key:"nfl",name:"USA - NFL"},odds:{fetchedAt:now}},now);
ok("unverified sporty becomes NO PLAY", rows[0].pick==="NO PLAY"&&rows[0].paid===null,rows[0]);
const r2=[{marketKey:"ft",line:44.5,pick:"OVER 44.5",grade:"A",paid:1.91,pSide:0.56,pPush:0,bookable:true,reason:"x"}];
B.apply(r2,{lg:{key:"cfl",name:"CFL"},odds:{fetchedAt:now}},now);
ok("out of scope NO PLAY", r2[0].pick==="NO PLAY",r2[0]);
ok("fix-for-all deleted AGENTS", !/fix for one is a fix for all/i.test(read("AGENTS.md")) && /this engine only/i.test(read("AGENTS.md")));
ok("saved price no fallback", !/shows \|\| PriceRule\.price\(z\.paid\)/.test(read("parts/12-learner/03-league-trust-html.js")));
ok("quarter not rejected in evaluate", !/Quarter line: split settlement is not predicted/.test(read("parts/08-engine/03-predict-legs.js")));
console.log(`batch1: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
