/* EV lab deleted (owner, 1 Jan 2027, LOCKED #50): the feature is deleted, and
   this test now guards its absence. Filename kept: the workflow names it. */
import fs from "node:fs"; import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const gone = (f) => { try { return /^\/\* Retired/.test(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (_e) { return true; } }; /* a retired stub holds no code: the push tool cannot delete a file */
let pass=0, fail=0; const ok=(n,c)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n); } };
ok("tools/ev-lab.mjs deleted", gone("tools/ev-lab.mjs"));
ok("own-job reports no EV/money", !/ev-lab|money-core|tellLab|tellMoney/.test(read("tools/own-job.mjs")));
ok("slip ranking has no EV", !/\bev\b|evp/.test(read("shared/slip-mix.js")));
console.log(`ev-lab: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
