const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

// Whole days left until an ISO date, rounded up (1.2 days left → 2), never below 0. 0 means it's today or already past.
// For countdowns: an archived organization's deletion, an invitation's expiry.
// `now` is passed in (e.g. the query's dataUpdatedAt), so components stay pure while rendering.
export function getDaysUntil(isoDate: string, now: number) {
    const millisecondsLeft = Date.parse(isoDate) - now;

    return Math.max(0, Math.ceil(millisecondsLeft / MILLISECONDS_PER_DAY));
}
