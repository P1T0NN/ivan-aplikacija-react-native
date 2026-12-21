// A date with day, month and year in the given language: "December 19, 2026" in English, "19. decembar 2026." in
// Serbian. For detail pages, where there's room for the exact day.
export function formatLongDate(isoDate: string, language: string) {
    return new Intl.DateTimeFormat(language, {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(isoDate));
}
