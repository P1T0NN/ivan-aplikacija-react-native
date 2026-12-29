// REACT NATIVE IMPORTS
import { Platform } from "react-native";

// LIBRARIES
import { MutationCache, onlineManager, QueryCache, QueryClient } from "@tanstack/react-query";
import * as Network from "expo-network";
import { toast } from "sonner-native";
import i18n from "@/lib/i18n";

// UTILS
import { getErrorMessageKey } from "@/features/errors/utils/getErrorMessageKey";
import { isOrganizationLockedError } from "@/features/organizations/utils/isOrganizationLockedError";
import { leaveLockedOrganization } from "@/features/organizations/utils/leaveLockedOrganization";

// TanStack Query's own default.
const MAX_QUERY_RETRIES = 3;

// One id, so several queries of one screen failing together show one toast.
const ORGANIZATION_LOCKED_TOAST_ID = "organization-locked";

// The one QueryClient for the whole app. Provided in src/app/_layout.tsx.
// Also the one place that handles an organization that was locked while somebody uses it: any request about it then fails
// with "organization_locked", and the user goes back to their organizations. No screen handles that itself.
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Asking again doesn't unlock an organization.
            retry: (failureCount, error) =>
                !isOrganizationLockedError(error) && failureCount < MAX_QUERY_RETRIES,
        },
    },
    queryCache: new QueryCache({
        onError: (error, query) => {
            // Nobody looks at it anymore: a request that was still running when its screen closed.
            const isUnused = query.getObserversCount() === 0;

            if (isUnused || !isOrganizationLockedError(error)) return;

            leaveLockedOrganization(queryClient);
            toast.error(i18n.t(getErrorMessageKey(error)), { id: ORGANIZATION_LOCKED_TOAST_ID });
        },
    }),
    mutationCache: new MutationCache({
        // No toast here: useAppMutation shows one for every failure.
        onError: (error, _variables, _onMutateResult, mutation) => {
            const canStay = mutation.meta?.staysOnOrganizationLocked === true;

            if (canStay || !isOrganizationLockedError(error)) return;

            leaveLockedOrganization(queryClient);
        },
    }),
});

// React Native has no browser "online" event: tell TanStack Query when the phone loses or regains
// its connection, so queries pause offline and refetch on reconnect. Skipped on web, where the
// browser already does this (and where API routes load this file on the server).
if (Platform.OS !== "web") {
    onlineManager.setEventListener((setOnline) => {
        let initialized = false;

        const subscription = Network.addNetworkStateListener((state) => {
            initialized = true;
            setOnline(Boolean(state.isConnected));
        });

        // Set the starting state, unless a change event already did.
        Network.getNetworkStateAsync()
            .then((state) => {
                if (!initialized) {
                    setOnline(Boolean(state.isConnected));
                }
            })
            .catch(() => {});

        return subscription.remove;
    });
}
