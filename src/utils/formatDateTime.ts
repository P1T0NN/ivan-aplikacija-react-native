// A moment as date with year, and time, in the given language and the phone's time zone: "Dec 25, 2026, 8:30 PM" in
// English. For when exactly something happened, also long ago (a sale).
export function formatDateTime(isoDate: string, language: string) {
    return new Intl.DateTimeFormat(language, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    }).format(new Date(isoDate));
}
