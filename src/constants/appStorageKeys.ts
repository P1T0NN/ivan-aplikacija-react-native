// Every key the app stores on the device (SecureStore) in one place, so two features never pick the same key.
export const APP_STORAGE_KEYS = {
    // The language picked in LanguageSelector (src/lib/i18n/language.ts). Absent = follow the phone.
    LANGUAGE_STORAGE_KEY: "app-language",
} as const;
