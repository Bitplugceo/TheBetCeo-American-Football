import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass=0, fail=0; const ok=(n,c,d)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n+(d!==undefined?" | "+JSON.stringify(d).slice(0,300):"")); } };
function load(file, name, extra={}) { const ctx={window:{}, console, ...extra}; vm.createContext(ctx); return vm.runInContext(read(file)+"\n"+name+";", ctx); }

const C=load("parts/08-engine/08-af-core.js","AFBatch4");
const dv=C.devig(1.70,2.10); ok("de-vig skew not 50/50", dv.over>0.54&&Math.abs(dv.over+dv.under-1)<1e-9,dv);
ok("de-vig even", Math.abs(C.devig(1.91,1.91).over-0.5)<1e-9);
ok("trust clamped", C.clampTrust(5)===0.6&&C.clampTrust(-1)===0&&C.clampTrust(0.2)===0.2);
ok("part learned bounded", C.partTrust([{gap:2,result:1.5},{gap:-2,result:-1}])>0&&C.partTrust([])===0);
ok("side market not 50 by construction", Math.abs(C.sideProb(0.5,22.5,21.5,0.3)-0.5)>0.01);
ok("blend no cliff", Math.abs(C.blend(50,44,0.2)-45.2)<1e-9);
ok("unknown team bridge wider", C.bridge("ncaaf").sigma>C.bridge("nfl").sigma);
ok("key numbers push", C.pushProb(3)>C.pushProb(2));
ok("demote judge thin keeps", C.demoteJudge([{d:0.01}]).demote===false);
ok("demote judge harm", C.demoteJudge(Array.from({length:400},()=>({d:0.01}))).demote===true);
console.log(`batch4: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
