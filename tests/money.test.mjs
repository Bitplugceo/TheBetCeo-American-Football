/* Money/price-rule deleted (owner, 1 Jan 2027, LOCKED #50): the feature is deleted, and
   this test now guards its absence. Filename kept: the workflow names it. */
import fs from "node:fs"; import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const gone = (f) => { try { return /^\/\* Retired/.test(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (_e) { return true; } }; /* a retired stub holds no code: the push tool cannot delete a file */
let pass=0, fail=0; const ok=(n,c)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n); } };
ok("tools/money-core.mjs deleted", gone("tools/money-core.mjs"));
ok("shared/price-rule.js deleted", gone("shared/price-rule.js"));
ok("page joins no price module", !/price-rule|price-receipt/.test(read("parts/ORDER-index.html")));
console.log(`money: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
