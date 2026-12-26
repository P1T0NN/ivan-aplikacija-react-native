// UTILS
import { addIsoDays } from "@/utils/addIsoDays";
import { getIsoDayCount } from "@/utils/getIsoDayCount";
import { parseIsoDay } from "@/utils/parseIsoDay";
import { toIsoDay } from "@/utils/toIsoDay";

// TYPES
import type { DayRange } from "@/components/ui/custom-components/date-range-picker/dateRangePickerTypes";

// Which moments a period of sales is compared with: as many days, right before it. The last 7 days: the 7 before those.
// Only today is different: yesterday until the same time as `now`, so half a day isn't compared with a whole one.
// From `from` until (not including) `to`, as Rust takes it.
export function getPreviousSalesPeriod({ startDay, endDay }: DayRange, now: Date): { from: Date; to: Date } {
    const from = parseIsoDay(addIsoDays(startDay, -getIsoDayCount(startDay, endDay)));

    if (!isOnlyToday({ startDay, endDay }, now)) return { from, to: parseIsoDay(startDay) };

    // Built from the date and the time, not "24 hours ago": a day has 23 or 25 hours when the clocks change.
    const sameTimeYesterday = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 1,
        now.getHours(),
        now.getMinutes(),
        now.getSeconds(),
    );

    // At exactly midnight the period would be empty, which Rust refuses.
    return { from, to: new Date(Math.max(sameTimeYesterday.getTime(), from.getTime() + 1000)) };
}

// Whether a period is today alone, from the button or picked under "Custom".
export function isOnlyToday({ startDay, endDay }: DayRange, now: Date) {
    const today = toIsoDay(now);

    return startDay === today && endDay === today;
}
