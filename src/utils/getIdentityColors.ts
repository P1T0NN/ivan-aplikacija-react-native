// UTILS
import { mixHslColors } from "@/utils/mixHslColors";

// TYPES
import type { THEME } from "@/lib/theme";

const IDENTITY_COLOR_KEYS = ["chart1", "chart2", "chart3", "chart4", "chart5"] as const;

// Same id, same color: a small string hash, kept in range on every step so it never overflows.
function getIdentityColorKey(id: string) {
    let hash = 0;

    for (const character of id) {
        hash = (hash * 31 + character.charCodeAt(0)) % IDENTITY_COLOR_KEYS.length;
    }

    return IDENTITY_COLOR_KEYS[hash];
}

// The color of an organization or a team, picked from the theme's chart colors by its id, so it keeps the same one
// everywhere and after a rename. `tint` is a soft background, `strong` a deep shade for text on it. Both stay readable for every chart color, in light and dark mode.
export function getIdentityColors(id: string, theme: (typeof THEME)["light" | "dark"]) {
    const color = theme[getIdentityColorKey(id)];

    return {
        tint: mixHslColors(color, theme.background, 0.82),
        strong: mixHslColors(color, theme.foreground, 0.35),
    };
}
