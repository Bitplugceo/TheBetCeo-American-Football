/* Design: Line recorder. Bangbet's lines (values only, no odds) are kept
   until a game begins, so the learner can see a game's first line, each move
   and its last line. The Worker only puts away what was read, unread.
   tools/lines-job.mjs folds the pieces into one file per game day. Nothing
   here is shown or used in a pick, and there is no closing-line value. */
import { PREFIX } from "./lines-sport.js";
const JSON_TYPE = { httpMetadata: { contentType: "application/json" } };
const piece = (bucket, src, at, head, text) => bucket.put(PREFIX + "raw/" + src + "-" + at + ".json", '{"v":1,"src":"' + src + '","at":' + at + "," + head + ',"raw":' + text + "}", JSON_TYPE);

/* what Bangbet (bb) has answered in this run. got: [[the kept answer, the game in its list], ...] */
export const BOOK_SRC = { bangbet: "bb" };
export async function linesBooks(bucket, got, now = Date.now()) {
  const out = {}; if (!bucket) return out;
  for (const book of Object.keys(BOOK_SRC)) { const list = (got || []).filter((x) => x && x[0] && x[0].book === book); if (!list.length) continue; await piece(bucket, BOOK_SRC[book], now, '"n":' + list.length, JSON.stringify(list)); out[BOOK_SRC[book]] = list.length; }
  return out;
}
