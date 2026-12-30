/* Design: what books.js has to know about American football. The numbers are SportyBet's own (Sportradar's), overtime counted unless it says otherwise:
     219 winner    223 handicap    225 total    227, 228 points of the home and away team    236 total and 303 handicap of a quarter    68 total, 66 handicap, 69 and 70 team points of the first half
     90 total of the second half without overtime. Superbet counts overtime in the second half, so that one is not taken from it */
const OU = ["12", "13"], HA = ["1714", "1715"], WIN = ["4", "5"];
export const PREFIX = "af/v1/books/", SPORT = 16, PER_RUN = 4, BLOCKED = /simulated|\bsrl\b|virtual|esport|cyber|madden/i;
/* how many hours ahead the timer reads, and after how many minutes a game that starts later than in 6 hours is read again. The page's list carries the lines, and the games are few: each is read often enough to count (90 minutes) */
export const AHEAD_H = 48, FAR_MIN = 65;
export const MARKETS = { 225: [OU, "total"], 68: [OU, "total"], 90: [OU, "total"], 227: [OU, "total"], 228: [OU, "total"], 69: [OU, "total"], 70: [OU, "total"], 236: [OU, "total", "quarternr"], 223: [HA, "hcp"], 66: [HA, "hcp"], 303: [HA, "hcp", "quarternr"], 219: [WIN, null] };
/* what the page is given, with the name of each market. H and A stand for the two teams. The other markets are read but not given: the page has no box for them */
export const NAMES = { 225: "Over/Under (incl. overtime)", 68: "1st Half - Over/Under", 227: "H Over/Under (incl. overtime)", 228: "A Over/Under (incl. overtime)", 223: "Handicap (incl. overtime)" };
export const SPORT_NAME = "American Football", PART_WORD = "quarter";
/* a game with this many of the usual markets needs no second bookmaker: Bangbet shows no quarter and no team total here, so Superbet is asked for every game */
export const FULL = 9, FEW = [];
export const SUPER = { sport: 12, markets: { 586: ["225", ""], 577: ["223", ""], 592: ["219", ""], 582: ["68", ""], 587: ["66", ""], 583: ["236", "first"], 200916: ["303", "last"], 581: ["227", ""] } };
/* where the app asks its server for games and lines, read by tools/lines-check.mjs */
export const APP = { list: "/sporty/af/list", one: "/sporty/af/event?id=" };
