// REACT NATIVE IMPORTS
import { Platform } from "react-native";

// EXPO IMPORTS
import * as SecureStore from "expo-secure-store";

// CONSTANTS
import { APP_STORAGE_KEYS } from "@/constants/appStorageKeys";

// UTILS
import { isAppAppearance } from "@/features/appearance/utils/isAppAppearance";

// TYPES
import type { AppAppearance } from "@/features/appearance/types/appearanceTypes";

// The user's pick, or "system" when they never picked one.
export function getSavedAppearance(): AppAppearance {
    // `expo export --platform web` loads this on the server, where there is no SecureStore.
    if (Platform.OS === "web") return "system";

    try {
        const savedAppearance = SecureStore.getItem(APP_STORAGE_KEYS.APPEARANCE_STORAGE_KEY);
        return isAppAppearance(savedAppearance) ? savedAppearance : "system";
    } catch {
        // Storage unreadable (e.g. iOS keychain before first unlock): follow the phone instead of crashing at launch.
        return "system";
    }
}
