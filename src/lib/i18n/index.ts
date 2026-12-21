// LIBRARIES
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// CONFIG
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from "./config";
import { getAppLanguage } from "./language";

// LOCALES
import en from "./locales/en.json";

// TYPES
import type { AppLanguage } from "./config";

export const defaultNS = "translation";

// One locale file per language in SUPPORTED_LANGUAGES; `satisfies` fails tsc if one is missing.
export const resources = {
    en: { translation: en },
} as const satisfies Record<AppLanguage, { translation: unknown }>;

i18n.use(initReactI18next).init({
    resources,
    defaultNS,
    // The user's pick, otherwise the phone's language. Fixed until changeAppLanguage reloads the app.
    lng: getAppLanguage(),
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: Object.keys(SUPPORTED_LANGUAGES),
    interpolation: { escapeValue: false }, // React already escapes output
});

export default i18n;
