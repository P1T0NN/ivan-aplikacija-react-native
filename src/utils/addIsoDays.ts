// UTILS
import { parseIsoDay } from "@/utils/parseIsoDay";
import { toIsoDay } from "@/utils/toIsoDay";

// The day so many days after (or before, when negative) a day like "2026-12-25". Counts calendar days, not 24 hours,
// so a day when the clocks change doesn't shift it.
export function addIsoDays(isoDay: string, days: number) {
    const date = parseIsoDay(isoDay);

    return toIsoDay(new Date(date.getFullYear(), date.getMonth(), date.getDate() + days));
}
