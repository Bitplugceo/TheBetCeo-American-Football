import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass=0, fail=0; const ok=(n,c,d)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n+(d!==undefined?" | "+JSON.stringify(d).slice(0,300):"")); } };
function load(file, name, extra={}) { const ctx={window:{}, console, ...extra}; vm.createContext(ctx); return vm.runInContext(read(file)+"\n"+name+";", ctx); }

const L=load("parts/08-engine/10-af-learning.js","AFBatch6");
const cal=L.fitCalibration([]); ok("calibration identity no evidence", Math.abs(L.calibrate(0.56,cal)-0.56)<1e-9);
const rows=Array.from({length:400},(_,i)=>({p:0.56,y:i%2,market:"ft",league:"nfl",ev:0.02,ret:i%2?0.91:-1}));
const cal2=L.fitCalibration(rows); ok("calibration bounded move", Math.abs(L.calibrate(0.56,cal2)-0.56)<=0.08);
ok("market prior bounded no resurrect", L.withPrior(0.56,0.5).p<=0.64 && L.withPrior(null,0.5).p===null);
ok("ev margin zero start", L.evMargin([])===0);
ok("ev margin proven losing band", L.evMargin(Array.from({length:400},()=>({ev:0.01,ret:-1})))>0);
ok("league monitor pause not kill", L.leagueMonitor(Array.from({length:100},()=>({y:0,p:0.56}))).state==="paused");
ok("parlay joint correlated", L.joint([0.6,0.6],[{league:"nfl",market:"ft"},{league:"nfl",market:"ft"}])>0.36);
ok("learner honesty kill stops all", L.honesty({kill:true}).live===0);
ok("brain off without proof", L.brainGate([]).serve===false);
ok("drift alarm", L.drift(Array.from({length:200},()=>({p:0.6,y:0}))).alarm===true);
ok("storage budget labelled", L.storageBudget(8e9).alarm===true);
console.log(`batch6: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
