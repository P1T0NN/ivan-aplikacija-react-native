const DAY_IN_MS = 24 * 60 * 60 * 1000;

// How many days a period has, the first and the last included: the same day twice is 1.
export function getIsoDayCount(startDay: string, endDay: string) {
    // A date without a time is read as UTC, where every day has 24 hours.
    return (Date.parse(endDay) - Date.parse(startDay)) / DAY_IN_MS + 1;
}
