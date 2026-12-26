// The calendar day of a moment, in the phone's time zone, as "2026-12-25". Days in this form compare with < and >.
export function toIsoDay(date: Date) {
    const year = String(date.getFullYear()).padStart(4, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}
