// Up to two letters for an avatar: the first letter of the first two words ("Acme Labs" → "AL", "Ana Petrović" → "AP"),
// or the first letter alone for one word ("Acme" → "A"). Used for organizations and people alike.
// Array.from splits by character, not UTF-16 unit, so a name starting with an emoji or "Č" keeps it whole.
export function getInitials(name: string) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => Array.from(word)[0] ?? "")
        .join("")
        .toUpperCase();
}
