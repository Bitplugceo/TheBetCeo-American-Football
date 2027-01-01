/* Design: what books.js has to know about American football. The numbers are the
   shared Sportradar numbers both Bangbet and SportyBet use, overtime counted
   unless it says otherwise:
     219 winner (never played, never read for a pick)  223 handicap  225 total
     227, 228 points of the home and away team  236 total and 303 handicap of a
     quarter  68 total, 66 handicap, 69 and 70 team points of the first half
     90 total of the second half without overtime.
   Owner, 1 Jan 2027: lines are Bangbet's only; SportyBet is a market-level
   catalogue check. */
const OU = ["12", "13"], HA = ["1714", "1715"], WIN = ["4", "5"];
export const PREFIX = "af/v1/books/", SPORT = 16, PER_RUN = 4, BLOCKED = /simulated|\bsrl\b|virtual|esport|cyber|madden/i;
/* how many hours ahead the timer reads, and after how many minutes a game that starts later than in 6 hours is read again */
export const AHEAD_H = 48, FAR_MIN = 65;
export const MARKETS = { 225: [OU, "total"], 68: [OU, "total"], 90: [OU, "total"], 227: [OU, "total"], 228: [OU, "total"], 69: [OU, "total"], 70: [OU, "total"], 236: [OU, "total", "quarternr"], 223: [HA, "hcp"], 66: [HA, "hcp"], 303: [HA, "hcp", "quarternr"], 219: [WIN, null] };
/* what the page is given, with the name of each market. H and A stand for the two teams */
export const NAMES = { 225: "Over/Under (incl. overtime)", 68: "1st Half - Over/Under", 227: "H Over/Under (incl. overtime)", 228: "A Over/Under (incl. overtime)", 223: "Handicap (incl. overtime)" };
export const SPORT_NAME = "American Football", PART_WORD = "quarter";
export const FULL = 9, FEW = [];
/* where the app asks its server for games and lines, read by tools/lines-check.mjs */
export const APP = { list: "/sporty/af/list", one: "/sporty/af/event?id=" };
