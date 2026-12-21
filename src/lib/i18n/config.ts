// Languages the app is translated into, each with its name in that language.
// Adding one? Add its locale file to `resources` (index.ts) and its code to expo-localization's
// supportedLocales in app.json (needs a new build).
export const SUPPORTED_LANGUAGES = {
    en: "English",
} as const;

export type AppLanguage = keyof typeof SUPPORTED_LANGUAGES;

// Used when none of the device's languages is supported.
export const DEFAULT_LANGUAGE: AppLanguage = "en";

export function isSupportedLanguage(code: string | null | undefined): code is AppLanguage {
    return code != null && Object.hasOwn(SUPPORTED_LANGUAGES, code);
}
