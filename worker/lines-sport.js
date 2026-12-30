/* Design: What the line recorder has to know about American football. The market numbers are SportyBet's own (Sportradar's), so a line of every bookmaker
   stands under the same number, overtime counted unless it says otherwise:
     219 winner    223 handicap    225 total    227, 228 points of the home and away team    236.1 to 236.4 total of a quarter    303.1 to 303.4 handicap of a quarter
     68 total, 66 handicap, 69 and 70 team points of the first half    90ot total of the second half with overtime (kept until 30 December 2026) */
export const PREFIX = "af/v1/lines/", SPORTRADAR = 16;
export const BLOCKED = /simulated|\bsrl\b|virtual|esport|cyber|madden/i;
/* the markets that are kept */
export const SPORTY = ["225", "68", "227", "228", "223", "219", "69", "70", "66", "236", "303", "90"];
/* markets seen from the home side, the pairs that change places when a bookmaker lists the teams the other way round, and the markets that say how early a game was seen.
   MOVE: a line that shifts less than this is no move */
export const SIDED = /^(219|223|66|303\.\d)$/, SWAP = { 227: "228", 228: "227", 69: "70", 70: "69" }, FULL = ["219", "223", "225"], TOTAL = "225", MOVE = 0.25;
/* how a game can end (status in Sportradar's list): after regular time, after overtime */
export const ENDED = [100, 110], VOID = [70, 80, 90, 91, 92, 93];
/* saved answers of the bookmaker that was read until 30 December 2026, which nothing uses any more */
export const OLD = [PREFIX + "raw/cb-", "af/v1/sb/cb-supplement.json", "af/v1/sr/day-"];
