// A date as short month and day in the given language: "Dec 19" in English, "19. dec" in Serbian.
// For "requested on" lines in lists, where the year rarely matters.
export function formatShortDate(isoDate: string, language: string) {
    return new Intl.DateTimeFormat(language, { month: "short", day: "numeric" }).format(
        new Date(isoDate),
    );
}
