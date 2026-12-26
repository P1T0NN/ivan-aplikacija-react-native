// UTILS
import { toIsoDay } from "@/utils/toIsoDay";

const WEEKS_SHOWN = 6;
const DAYS_IN_WEEK = 7;

// A month as calendar rows of 7 days ("2026-12-25"), with null for the places before its first and after its last day.
// Always 6 rows, the most a month can need, so a calendar keeps its height from month to month.
// `month` is 0 to 11 and `firstWeekday` 0 (Sunday) to 6, like in Date.
export function getMonthWeeks(year: number, month: number, firstWeekday: number): (string | null)[][] {
    const blankDays = (new Date(year, month, 1).getDay() - firstWeekday + DAYS_IN_WEEK) % DAYS_IN_WEEK;

    return Array.from({ length: WEEKS_SHOWN }, (_week, weekIndex) =>
        Array.from({ length: DAYS_IN_WEEK }, (_day, weekdayIndex) => {
            const date = new Date(year, month, weekIndex * DAYS_IN_WEEK + weekdayIndex - blankDays + 1);

            return date.getMonth() === month ? toIsoDay(date) : null;
        }),
    );
}
