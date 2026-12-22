// CONFIG
import { APPEARANCES } from "@/features/appearance/config";

// TYPES
import type { AppAppearance } from "@/features/appearance/types/appearanceTypes";

export function isAppAppearance(value: string | null): value is AppAppearance {
    return APPEARANCES.some((appearance) => appearance === value);
}
