// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// DATA
import { authQueryKeys } from "@/features/auth/data/authQueryKeysData";

// QUERIES
import { fetchMyAccountsQuery } from "@/features/auth/queries/fetchMyAccountsQuery";

/**
 * Connects a Google account to the signed-in user, in the same in-app browser as Google sign-in. Closing the browser
 * doesn't throw, so it asks afterwards whether the account is there: false means the user cancelled.
 */
export const connectGoogle = appMutationOptions({
    mutationFn: async () => {
        await authClient.linkSocial({
            provider: "google",
            callbackURL: "/profile/sign-in-methods",
            fetchOptions: { throw: true },
        });

        const accounts = await fetchMyAccountsQuery();

        return accounts.some((account) => account.providerId === "google");
    },
    invalidates: () => authQueryKeys.myAccounts(),
});
