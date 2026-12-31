/* Closing capture T-60/T-15/last measured minutes, missed never backfilled,
   exact T-2 never claimed. Winner recorded played:false. */
export function closingSlots(start, now) {
  return [["T-60", 60], ["T-15", 15], ["last", 2]].map(([slot, min]) => {
    const at = Number(start) - min * 60000;
    return { slot, at, missed: Number(now) > at + 5 * 60000, measuredMinutes: Math.round((Number(start) - Number(now)) / 60000) };
  });
}
export const RECORDED_ONLY = [{ market: "winner", played: false }];
