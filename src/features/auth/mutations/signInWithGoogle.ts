// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

/**
 * Opens Google sign-in in an in-app browser. Signs in, or signs up when the Google account is new.
 * Resolves when the browser closes, with whether they signed in. Cancelling doesn't throw: it's false then, seen from the
 * session cookie that is missing. After true, authClient.useSession() is still loading the session.
 */
export const signInWithGoogle = appMutationOptions({
    mutationFn: async () => {
        await authClient.signIn.social({
            provider: "google",
            callbackURL: "/",
            fetchOptions: { throw: true },
        });

        const cookies = await authClient.getCookie();

        return cookies.includes("session_token");
    },
});
