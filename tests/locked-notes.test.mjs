/* Every fix behind a locked note must still stand, and LOCKED-NOTES.md must say the same as the list. */
/* LOCKED NOTE #846 (LOCKED #846): issue 611, LOCKED NOTE #864 (LOCKED #864): issue 1353, LOCKED NOTE #878 (LOCKED #878): issue 2048, LOCKED NOTE #886 (LOCKED #886): issue 2474. Fixed for good, see LOCKED-NOTES.md. */
import fs from "node:fs";
import { check, load, markdown, weakNotes } from "../tools/locked-notes.mjs";
const bad = check(), notes = load();
let page = ""; try { page = fs.readFileSync(new URL("../LOCKED-NOTES.md", import.meta.url), "utf8"); } catch (_e) {}
if (page !== markdown(notes)) bad.push("LOCKED-NOTES.md is not up to date: run node tools/locked-notes.mjs --write");
const known = new Set(notes.map((x) => x.n));
for (const f of new Set(notes.map((x) => x.file))) for (const m of (fs.existsSync(new URL("../" + f, import.meta.url)) ? fs.readFileSync(new URL("../" + f, import.meta.url), "utf8") : "").matchAll(/LOCKED NOTE #(\d+)/g)) if (!known.has(Number(m[1]))) bad.push(`${f} names note #${m[1]}, which is not in the list`);
/* notes whose snippet does not carry the behaviour: this list is pinned and may only shrink (give the note a behaviour-carrying snippet or a named behaviour test, then take its number out) */
const WEAK = [5,33,44,46,49,61,69,75,76,77,79,84,85,88,89,91,93,95,104,105,108,110,112,119,121,122,130,133,138,141,142,143,145,146,147,148,149,151,152];
const weak = weakNotes(notes); if (JSON.stringify(weak) !== JSON.stringify(WEAK)) bad.push("weak locked notes changed: now " + weak.join(",") + " (a new weak note is not allowed; a strengthened one comes off the pinned list)");
/* weak tests of the list, part 8 */
{ /* the whole engine is searched for marks, not only the files a note names */
  const root = new URL("..", import.meta.url), marks = new Map(); (function walk(d) { for (const x of fs.readdirSync(new URL(d || ".", root), { withFileTypes: true })) { if (/^(\.git|node_modules)$/.test(x.name)) continue; if (x.isDirectory()) walk(d + x.name + "/"); else if (/\.(m?js|cjs|html|css|ya?ml|toml|md|py|sh|webmanifest)$/.test(x.name) && x.name !== "LOCKED-NOTES.md") for (const m of fs.readFileSync(new URL(d + x.name, root), "utf8").matchAll(/LOCKED NOTE #(\d+)/g)) { const n = Number(m[1]); if (!marks.has(n)) marks.set(n, new Set()); marks.get(n).add(d + x.name); } } })("");
  for (const [n, files] of marks) if (!known.has(n)) bad.push(`#611 #1353 ${[...files].join(", ")} names note #${n}, which is not in the list`);
  /* a mark in the code stands at least in the file its note names: two that changed places are seen */
  for (const x of notes) { const at = [...(marks.get(x.n) || [])].filter((f) => !f.startsWith("tests/")); if (at.length && !at.includes(x.file)) bad.push(`#2048 the mark of note #${x.n} stands in ${at.join(", ")}, not in ${x.file}`); }
  const LEAST = 696; if (notes.length < LEAST || marks.size < 100) bad.push(`#611 only ${notes.length} notes and ${marks.size} marks are left; there were ${LEAST} notes when this was written, and a note is never taken away`);
  /* the check itself, with a made-up note */
  const made = (x) => check([Object.assign({ n: 1, title: "made up", was: "a", now: "b", file: "tools/locked-notes.mjs", has: ["import fs from"] }, x)]), one = (n, x, re) => { const r = made(x); if (re ? !(r.length && r.every((t) => re.test(t))) : r.length) bad.push(n + ": " + JSON.stringify(r)); };
  one("#2474 a note that stands gives nothing", {}); one("#2474 the old fault that is back is told", { gone: ["export function check("] }, /the old fault is back/); one("#2474 a fix that is gone is told", { has: ["this text stands nowhere: " + "really"] }, /the fix is no longer in/); one("#2474 a file that is gone is told", { file: "tools/none.mjs" }, /is missing/); one("#2474 a gap in the numbers is told", { n: 2 }, /without a gap/); }
bad.forEach((b) => console.error("FAIL " + b));
console.log(`locked notes: ${notes.length} checked, ${bad.length} failed`);
process.exit(bad.length ? 1 : 0);
/* LOCKED NOTE #271 (LOCKED #271): home-screen name is TheBetCeo 🏈 (manifest, apple title and page title). */
