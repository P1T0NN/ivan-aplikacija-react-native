// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

/**
 * Opens Google sign-in in an in-app browser. Signs in, or signs up when the Google account is new.
 * Resolves when the browser closes; a cancelled sign-in simply leaves the user signed out.
 */
export const signInWithGoogle = appMutationOptions({
    mutationFn: () =>
        authClient.signIn.social({
            provider: "google",
            callbackURL: "/",
            fetchOptions: { throw: true },
        }),
});
