// REACT NATIVE IMPORTS
import { Platform } from "react-native";

// EXPO IMPORTS
import { reloadAppAsync } from "expo";
import { getLocales } from "expo-localization";
import * as SecureStore from "expo-secure-store";

// CONFIG
import { DEFAULT_LANGUAGE, isSupportedLanguage } from "./config";

// CONSTANTS
import { APP_STORAGE_KEYS } from "@/constants/appStorageKeys";

// TYPES
import type { AppLanguage } from "./config";

// The language picked in LanguageSelector, or null to follow the phone. Read once at startup (synchronously, so
// the first screen is already right): changing it reloads the app, so it can't go stale while running.
const savedLanguage = readSavedLanguage();

function readSavedLanguage(): AppLanguage | null {
    // `expo export --platform web` loads this on the server, where there is no SecureStore.
    if (Platform.OS === "web") return null;

    try {
        const saved = SecureStore.getItem(APP_STORAGE_KEYS.LANGUAGE_STORAGE_KEY);
        return isSupportedLanguage(saved) ? saved : null;
    } catch {
        // Storage unreadable (e.g. iOS keychain before first unlock): follow the phone instead of crashing at launch.
        return null;
    }
}

export function getSavedLanguage() {
    return savedLanguage;
}

// The first of the phone's languages (in the user's order) that the app supports. Also reflects the per-app
// language setting on iOS and Android 13+.
export function getDeviceLanguage(): AppLanguage {
    const codes = getLocales().map((locale) => locale.languageCode);

    return codes.find(isSupportedLanguage) ?? DEFAULT_LANGUAGE;
}

// What the app shows: the user's own pick first, otherwise the phone's language.
export function getAppLanguage(): AppLanguage {
    return savedLanguage ?? getDeviceLanguage();
}

// Saves the pick (null = follow the phone again) and reloads the app.
// SYSTEM DESIGN: a reload, not i18n.changeLanguage. i18n.t() is also called outside components (toasts, errors,
// module-level texts), so re-rendering wouldn't reach all text; a reload does, at the cost of a second of loading.
export async function changeAppLanguage(language: AppLanguage | null) {
    if (language) SecureStore.setItem(APP_STORAGE_KEYS.LANGUAGE_STORAGE_KEY, language);
    else await SecureStore.deleteItemAsync(APP_STORAGE_KEYS.LANGUAGE_STORAGE_KEY);

    // Expo's reload works in Expo Go, dev and release builds, and keeps the running bundle. Not DevSettings.reload
    // (it restarted JS without Expo's native modules: "Cannot find native module 'ExpoAsset'"), and not
    // Updates.reloadAsync (throws in development and would also apply a downloaded OTA update mid-change).
    await reloadAppAsync("Language changed");
}
