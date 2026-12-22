// EXPO IMPORTS
import * as SecureStore from "expo-secure-store";

// CONSTANTS
import { APP_STORAGE_KEYS } from "@/constants/appStorageKeys";

// UTILS
import { applyAppearance } from "@/features/appearance/utils/applyAppearance";

// TYPES
import type { AppAppearance } from "@/features/appearance/types/appearanceTypes";

// Saves the user's pick and shows it right away.
export function changeAppearance(appearance: AppAppearance) {
    SecureStore.setItem(APP_STORAGE_KEYS.APPEARANCE_STORAGE_KEY, appearance);
    applyAppearance(appearance);
}
