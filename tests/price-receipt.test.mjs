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
console.log(`price-receipt: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
