import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass=0, fail=0; const ok=(n,c,d)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n+(d!==undefined?" | "+JSON.stringify(d).slice(0,300):"")); } };
function load(file, name, extra={}) { const ctx={window:{}, console, ...extra}; vm.createContext(ctx); return vm.runInContext(read(file)+"\n"+name+";", ctx); }

const I=load("parts/08-engine/07-af-intervals.js","AFBatch3");
const iv=I.interval(0.56,{nEff:40,sig:0.03});
ok("interval brackets p", iv.qLo<0.56&&iv.qHi>0.56,iv);
ok("thin widens", I.interval(0.56,{nEff:5}).qLo<I.interval(0.56,{nEff:100}).qLo);
ok("grade on lower reachable", I.grade(0.575)==="A"&&I.grade(0.545)==="B"&&I.grade(0.52)==="C");
const rows=[{marketKey:"ft",line:44.5,pick:"OVER 44.5",grade:"C",pSide:0.60,pPush:0,paid:1.91,reason:"x"}];
I.apply(rows,{gH:[1,2,3,4,5],gA:[1,2,3,4,5]});
ok("row qLo/qHi/range", rows[0].qLo<0.6&&rows[0].qHi>0.6&&/range/.test(rows[0].reason),rows[0]);
ok("alternate best EV one row", I.bestAlternate([{line:44.5,p:0.56,push:0,paid:1.91},{line:43.5,p:0.59,push:0,paid:1.85}]).line===43.5);
ok("alternate quarter push EV", I.bestAlternate([{line:44.25,p:0.55,push:0.04,paid:1.91}]).ev>0);
console.log(`batch3: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
