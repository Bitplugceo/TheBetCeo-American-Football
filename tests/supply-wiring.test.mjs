import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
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
// alternate ladder via shared formula, SportyBet-listed only, price internal
const F=ctx.AFFormula, model={honest:F.honest("ncaaf",{t:52,d:3},{ft:44.5,hcp:3.5},72,null),from:F.PLAY.from};
const q={line:44.5,sporty:true,overPaid:1.91,underPaid:1.91,ladder:[
 {line:44.5,sporty:true,overPaid:1.91,underPaid:1.91},
 {line:43.5,sporty:true,overPaid:1.95,underPaid:2.0},
 {line:40.5,sporty:false,overPaid:2.5,underPaid:1.5},
 {line:41.5,overPaid:2.5,underPaid:1.5}]};
const alt=S.bestLadder("ft",model,q,"OVER");
ok("alternate best EV sporty only", alt&&alt.leg.line===43.5&&alt.ev>0,alt);
ok("alternate no price in label", alt&&!/1\.8|2\.5/.test(alt.why),alt&&alt.why);
// side-part learning + calibration settled rows
const picks=[];
for(let i=0;i<120;i++)picks.push({marketKey:"tth",prob:0.6,resultStatus:i<84?"win":"loss",paid:1.91});
for(let i=0;i<10;i++)picks.push({marketKey:"ft",prob:0.9,resultStatus:"push"});
const settled=S.settledFrom(picks);
ok("settled rows win/loss only", settled.length===120&&settled[0].y===1&&Number.isFinite(settled[0].ev),settled[0]);
const part=S.sidePart(picks);
ok("side part learned bounded shrunk", part>0&&part<=0.6,part);
ok("side part no evidence zero", S.sidePart([])===0);
const model2={honest:F.honest("nfl",{t:47,d:3},{ft:44.5,hcp:3.5,tth:24.5},72,null),from:F.PLAY.from};
const before=F.honestOver(model2.honest,"tth",24.5); S.applySidePart(model2,part);
ok("side part moves shared formula", Math.abs(F.honestOver(model2.honest,"tth",24.5)-before)>1e-6,{before,after:F.honestOver(model2.honest,"tth",24.5)});
// closing scheduling: future slots only, missed never backfilled, no price stored
const timers=[]; const sent=[];
const sched=S.scheduleClosing({id:"e1",start:now+70*60000},{ft:{line:44.5,overPaid:1.91}},(r)=>sent.push(r),now,(fn,ms)=>{timers.push({fn,ms});return timers.length;});
ok("closing T-60/T-15/last scheduled", sched.map(s=>s.slot).join()==="T-60,T-15,last"&&timers.length===3,sched);
timers[0].fn(); ok("closing record no price", sent.length===1&&sent[0].slot==="T-60"&&!JSON.stringify(sent[0]).includes("1.91"),sent[0]);
const late=S.scheduleClosing({id:"e1",start:now+10*60000},{ft:{line:44.5}},()=>{},now,(fn,ms)=>1);
ok("missed closing never backfilled", late.every(s=>s.slot==="last"),late);
// live wiring in predict path
const pred=read("parts/08-engine/03-predict-legs-02.js");
ok("predict feeds o.context+settled+closing+ladder", /AFSupply\.contextFrom/.test(pred)&&/AFSupply\.settledFrom/.test(pred)&&/scheduleClosing/.test(pred)&&/bestLadder/.test(pred));
ok("supply in ORDER", /11-af-supply/.test(read("parts/ORDER-index.html")));
const wk=read("worker/closing.js")+read("worker/evidence-route.js");
ok("worker closing due+route", /dueSlots/.test(wk)&&/evidence\/v2\/closing/.test(wk));
console.log(`supply-wiring: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
