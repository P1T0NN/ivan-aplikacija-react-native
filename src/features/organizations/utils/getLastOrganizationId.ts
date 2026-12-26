// EXPO IMPORTS
import * as SecureStore from "expo-secure-store";

// CONSTANTS
import { APP_STORAGE_KEYS } from "@/constants/appStorageKeys";

// The organization opened last on this phone, or null. The user may have left it since, or signed in with another
// account, so only use it to look the organization up in a list Rust sent.
export function getLastOrganizationId(): string | null {
    try {
        return SecureStore.getItem(APP_STORAGE_KEYS.LAST_ORGANIZATION_STORAGE_KEY);
    } catch {
        // Storage unreadable: the same as never having opened one.
        return null;
    }
}
