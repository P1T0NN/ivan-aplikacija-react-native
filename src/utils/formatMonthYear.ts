// A date as month and year in the given language: "December 2026" in English, "decembar 2026." in Serbian.
// For "member since" / "created" lines, where the exact day doesn't matter.
export function formatMonthYear(isoDate: string, language: string) {
    return new Intl.DateTimeFormat(language, { month: "long", year: "numeric" }).format(
        new Date(isoDate),
    );
}
