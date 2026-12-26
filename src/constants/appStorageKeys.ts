// Every key the app stores on the device (SecureStore) in one place, so two features never pick the same key.
export const APP_STORAGE_KEYS = {
    // The language picked in LanguageSelector (src/lib/i18n/language.ts). Absent = follow the phone.
    LANGUAGE_STORAGE_KEY: "app-language",
    // System, light or dark, picked on Profile (src/features/appearance). Absent = follow the phone.
    APPEARANCE_STORAGE_KEY: "app-appearance",
    // The organization opened last (src/features/organizations/utils/saveLastOrganizationId.ts). Absent = none yet.
    LAST_ORGANIZATION_STORAGE_KEY: "last-organization-id",
} as const;
