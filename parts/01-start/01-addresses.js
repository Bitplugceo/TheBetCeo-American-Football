/* PART of index.html. */
/* LOCKED INPUT: every part of this file between a LOCKED INPUT note and its END note is locked.
   Owner order (21 Dec 2026): this code fetches or reads stats, fixtures or market lines. No AI model or developer may
   change, rename, refactor or "fix" it unless the owner asks for that change in their own words.
   tests/locked-inputs.test.mjs fails, and the worker is not deployed, when it is changed. */
(function () { try { [localStorage, sessionStorage].forEach(function (st) { var ks = []; for (var i = 0; i < st.length; i++) ks.push(st.key(i)); ks.forEach(function (k) { var n = /^T{2}_/.test(k) ? "AF_" + k.slice(3) : /^t{2}[A-Z0-9-]/.test(k) ? "af" + k.slice(2) : null; if (n && st.getItem(n) === null) st.setItem(n, st.getItem(k)); }); }); } catch (_e) {} })();
