/* LOCKED #44 superseded: price receipt deleted (owner, 1 Jan 2027, LOCKED #50): the feature is deleted, and
   this test now guards its absence. Filename kept: the workflow names it. */
import fs from "node:fs"; import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const gone = (f) => { try { return /^\/\* Retired/.test(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (_e) { return true; } }; /* a retired stub holds no code: the push tool cannot delete a file */
let pass=0, fail=0; const ok=(n,c)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n); } };
ok("shared/price-receipt.js deleted", gone("shared/price-receipt.js"));
ok("worker picks store no receipt/paid", !/PriceReceipt|receipt|paid/.test(read("worker/picks-01.js")));
ok("evidence stores no receipt", !/receipt\s*:/.test(read("parts/08-engine/06-af-evidence.js")));
/* owner, 2 Jan 2027: receipt/recipe removed entirely - no UI, no counts, no storage writing; settlement stays */
const walk=(d)=>fs.readdirSync(path.join(ROOT,d),{withFileTypes:true}).flatMap((e)=>e.isDirectory()?walk(d+"/"+e.name):[d+"/"+e.name]);
const pageParts=walk("parts").filter((f)=>/\.(js|html)$/.test(f));
ok("no page part names PriceReceipt (no receipt UI or counts)", pageParts.every((f)=>!/PriceReceipt/.test(read(f))), pageParts.filter((f)=>/PriceReceipt/.test(read(f))));
ok("tracker summary is settlement counts only", /TableView\.counts\(/.test(read("parts/10-tracked-picks/05-render-tracker.js")) && !/receipt/i.test(read("parts/10-tracked-picks/05-render-tracker.js")));
ok("phone storage writing strips any old receipt, settlement untouched", /delete p\.priceReceipt/.test(read("parts/10-tracked-picks/02-one-pick.js")) && /resultStatus/.test(read("parts/10-tracked-picks/02-one-pick.js")));
ok("sync to worker strips any old receipt", /delete snap\.priceReceipt/.test(read("parts/10-tracked-picks/03-track-picks.js")));
console.log(`price-receipt: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
