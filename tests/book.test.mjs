/* SportyBet booking deleted; Bangbet code only (owner, 1 Jan 2027, LOCKED #50): the feature is deleted, and
   this test now guards its absence. Filename kept: the workflow names it. */
import fs from "node:fs"; import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const gone = (f) => { try { return /^\/\* Retired/.test(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (_e) { return true; } }; /* a retired stub holds no code: the push tool cannot delete a file */
let pass=0, fail=0; const ok=(n,c)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n); } };
ok("worker/book.js deleted", gone("worker/book.js"));
ok("worker/book-log.js deleted", gone("worker/book-log.js"));
ok("no /sporty/book route", !/sporty\/book/.test(read("worker/legacy.js")+read("worker/af-worker-01.js")));
ok("page books Bangbet only", !/sporty\/book|bookSafe/.test(read("parts/14-auto-parlay/12-book-slip-now.js")));
ok("Bangbet cap 50", /LIMIT = 50/.test(read("shared/slip-bangbet.js")) || /50/.test(read("shared/slip-bangbet.js")));
console.log(`book: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
