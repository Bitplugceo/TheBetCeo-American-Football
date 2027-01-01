import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
const retired = (f) => { try { return /^\/\* Retired/.test(fs.readFileSync(new URL("../" + f, import.meta.url), "utf8")); } catch (_e) { return true; } }; /* a retired stub holds no code: the push tool cannot delete a file */
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let pass=0, fail=0; const ok=(n,c,d)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n+(d!==undefined?" | "+JSON.stringify(d).slice(0,300):"")); } };
const ctx={window:{},console,setTimeout,clearTimeout}; vm.createContext(ctx);
vm.runInContext(read("shared/af-formula.js"),ctx);
const S=vm.runInContext(read("parts/08-engine/11-af-supply.js")+"\nAFSupply;",ctx);
const now=1800000000000, day=86400000;
const g=(t,pf,pa)=>({t,pf,pa});
const o={fixture:{start:now+2*day,home:"KC",away:"BUF"},lg:{key:"nfl"},
 gH:[g(now-7*day,27,20),g(now-14*day,24,17)],gA:[g(now-10*day,20,27),g(now-17*day,17,24)]};
const c=S.contextFrom(o,now);
ok("context live-fed rest+pace from last-5", c.restDiff===-3 && Number.isFinite(c.paceDiff),c);
ok("unknown epa/wind stay unknown (wider, no term)", c.epaDiff===undefined && c.windMph===undefined,c);
const c2=S.contextFrom({...o,context:{epaDiff:0.12,windMph:18,dome:false}},now);
ok("supplied context passes through", c2.epaDiff===0.12&&c2.windMph===18,c2);
// EPA parse: nflverse pbp csv shape, last 5 games per team only
const rows=["game_id,posteam,epa"];
for(let gm=1;gm<=7;gm++)for(let i=0;i<4;i++){rows.push(`2026_${gm}_KC_BUF,KC,${gm===1?-9:0.2}`);rows.push(`2026_${gm}_KC_BUF,BUF,0`);}
const epa=S.epaFromCsv(rows.join("\n"),"KC","BUF");
ok("epa last-5 diff", Math.abs(epa-0.2)<1e-9,epa);
ok("epa unknown team undefined", S.epaFromCsv(rows.join("\n"),"XX","BUF")===undefined);
// NWS parse
const wind=S.windFromNws({properties:{periods:[{startTime:new Date(now).toISOString(),windSpeed:"5 mph"},{startTime:new Date(now+2*day).toISOString(),windSpeed:"17 mph"}]}},now+2*day);
ok("nws wind at kickoff", wind===17,wind);
// fetch wiring with budget/backoff, unverified labelled
let calls=0; const fake=async(url)=>{calls++;return{ok:true,status:200,text:async()=>rows.join("\n"),json:async()=>({properties:{forecastHourly:"https://api.weather.gov/x"}})};};
const got=await S.fetchEpa(fake,2026,"KC","BUF",now);
ok("epa fetch labelled unverified+free", Math.abs(got.epaDiff-0.2)<1e-9&&/unverified/.test(got.label)&&/CC-BY/.test(got.label),got);
const got2=await S.fetchEpa(fake,2026,"KC","BUF",now+1000);
ok("epa cache/budget no second call", calls===1&&got2.cached===true,{calls,got2});
const bad=async()=>({ok:false,status:429,text:async()=>"",json:async()=>({})});
const r429=await S.fetchWind(bad,39,-94,now+2*day,now);
ok("nws refusal backoff unknown", r429.windMph===undefined&&/backoff|refused/.test(r429.why),r429);
// alternate ladder EV selection deleted (LOCKED #50): main Bangbet line only
ok("no bestLadder/closing scheduler", S.bestLadder===undefined && S.scheduleClosing===undefined);
// side-part learning + calibration settled rows
const picks=[];
for(let i=0;i<120;i++)picks.push({marketKey:"tth",prob:0.6,resultStatus:i<84?"win":"loss"});
for(let i=0;i<10;i++)picks.push({marketKey:"ft",prob:0.9,resultStatus:"push"});
const settled=S.settledFrom(picks);
ok("settled rows win/loss only, no EV/return", settled.length===120&&settled[0].y===1&&settled[0].ev===undefined&&settled[0].ret===undefined,settled[0]);
const part=S.sidePart(picks);
ok("side part learned bounded shrunk", part>0&&part<=0.6,part);
ok("side part no evidence zero", S.sidePart([])===0);
const F=ctx.AFFormula, model2={honest:F.honest("nfl",{t:47,d:3},{ft:44.5,hcp:3.5,tth:24.5},72,null)};
const before=F.honestOver(model2.honest,"tth",24.5); S.applySidePart(model2,part);
ok("side part moves shared formula", Math.abs(F.honestOver(model2.honest,"tth",24.5)-before)>1e-6,{before,after:F.honestOver(model2.honest,"tth",24.5)});
// live wiring in predict path
const pred=read("parts/08-engine/03-predict-legs-02.js");
ok("predict feeds o.context+settled, no closing/ladder EV", /AFSupply\.contextFrom/.test(pred)&&/AFSupply\.settledFrom/.test(pred)&&!/scheduleClosing|bestLadder/.test(pred));
ok("supply in ORDER", /11-af-supply/.test(read("parts/ORDER-index.html")));
ok("worker closing deleted, no closing route", retired("worker/closing.js") && !/closing/.test(read("worker/evidence-route.js")));
console.log(`supply-wiring: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
