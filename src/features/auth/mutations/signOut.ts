// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { queryClient } from "@/lib/tanstackQuery/queryClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

/**
 * Signs out: Better Auth deletes the session on the server and clears the stored cookie, and the root layout
 * swaps to the login screen. The JWT for Rust needs nothing here: it belongs to the old session, so it's never
 * sent again (getRustApiJwt).
 */
export const signOut = appMutationOptions({
    mutationFn: async () => {
        await authClient.signOut({ fetchOptions: { throw: true } });

        // Everything cached was loaded for this user (their organizations, …): the next account signed in on this
        // phone must not see it, not even for a moment before its own data loads.
        queryClient.clear();
    },
});
