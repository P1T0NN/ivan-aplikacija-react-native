// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

/**
 * Removes the signed-in user's photo (e.g. the one Google gave at sign-up), so their initials show instead. Better
 * Auth refreshes the session by itself. Signing in with Google again doesn't bring it back: Better Auth only copies
 * the Google profile on sign-up (`overrideUserInfoOnSignIn` is off).
 * The app can't upload a photo yet, so this can't be undone from the app.
 */
export const removeProfilePhoto = appMutationOptions({
    mutationFn: async () => {
        await authClient.updateUser({ image: null, fetchOptions: { throw: true } });
    },
    // Member lists and pages show the user's photo too.
    invalidates: () => organizationsQueryKeys.organizations(),
});
