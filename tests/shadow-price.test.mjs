/* Shadow price deleted (owner, 1 Jan 2027, LOCKED #50): the feature is deleted, and
   this test now guards its absence. Filename kept: the workflow names it. */
import fs from "node:fs"; import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const gone = (f) => !fs.existsSync(path.join(ROOT, f));
let pass=0, fail=0; const ok=(n,c)=>{ if(c)pass++; else {fail++; console.log("FAIL "+n); } };
ok("no shadowPrices in worker books", !/shadowPrice/.test(read("worker/books-01.js")+read("worker/books-02.js")+read("worker/books-03.js")));
ok("learner asks for no shadow price (old field stripped on read)", !/shadowAsk|shadowPrices/.test(read("worker/learn-01.js")) && /shadowPrice: undefined/.test(read("worker/learn-01.js")));
ok("own-job tells no shadow price", !/shadowTell/.test(read("tools/own-job.mjs")));
console.log(`shadow-price: ${pass} passed, ${fail} failed`); if(fail)process.exit(1);
