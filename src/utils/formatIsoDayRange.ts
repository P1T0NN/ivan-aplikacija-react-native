// UTILS
import { parseIsoDay } from "@/utils/parseIsoDay";

// A period in the given language: "Dec 1, 2026 – Dec 25, 2026", or only "Dec 25, 2026" when it's one day.
export function formatIsoDayRange(startDay: string, endDay: string, language: string) {
    const dayFormat = new Intl.DateTimeFormat(language, {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    const startLabel = dayFormat.format(parseIsoDay(startDay));

    if (startDay === endDay) return startLabel;

    return `${startLabel} – ${dayFormat.format(parseIsoDay(endDay))}`;
}
