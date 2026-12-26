// The moment a day like "2026-12-25" starts (00:00) in the phone's time zone. Not new Date("2026-12-25"): that is 00:00 in
// UTC, which is still the day before in America.
export function parseIsoDay(isoDay: string) {
    const [year, month, day] = isoDay.split("-").map(Number);

    return new Date(year, month - 1, day);
}
