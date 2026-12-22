// A moment as short date and time in the given language and the phone's time zone: "Dec 19, 02:05 PM" in English.
// For recent activity (e.g. when a device was last used), where the year is obvious.
export function formatShortDateTime(isoDate: string, language: string) {
    return new Intl.DateTimeFormat(language, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(isoDate));
}
