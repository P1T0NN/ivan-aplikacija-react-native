// EXPO IMPORTS
import * as SecureStore from "expo-secure-store";

// CONSTANTS
import { APP_STORAGE_KEYS } from "@/constants/appStorageKeys";

// Remembers on this phone which organization was opened last, to fill it in for the user later ("Record a sale").
export function saveLastOrganizationId(organizationId: string) {
    try {
        SecureStore.setItem(APP_STORAGE_KEYS.LAST_ORGANIZATION_STORAGE_KEY, organizationId);
    } catch {
        // Storage not writable: only a convenience is lost, so opening the organization must not fail over it.
    }
}
