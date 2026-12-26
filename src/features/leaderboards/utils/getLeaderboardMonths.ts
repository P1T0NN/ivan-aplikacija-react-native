// UTILS
import { parseIsoDay } from "@/utils/parseIsoDay";
import { toIsoDay } from "@/utils/toIsoDay";

// Every month from the first to the last one, newest first, each as its first day: "2026-12-01", "2026-11-01", ...
export function getLeaderboardMonths(firstMonth: string, lastMonth: string) {
    const months: string[] = [];
    let month = lastMonth;

    while (month >= firstMonth) {
        months.push(month);

        const monthDate = parseIsoDay(month);
        month = toIsoDay(new Date(monthDate.getFullYear(), monthDate.getMonth() - 1, 1));
    }

    return months;
}
