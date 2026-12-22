// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// DATA
import { authQueryKeys } from "@/features/auth/data/authQueryKeysData";

/**
 * Disconnects the user's Google account: `mutate(accountId)`, the account row's `id` from fetchMyAccountsQuery, not
 * Google's own user id (`account.accountId`). They can still sign in with an emailed code.
 */
export const disconnectGoogle = appMutationOptions({
    mutationFn: async (accountId: string) => {
        await authClient.unlinkAccount({ accountId, fetchOptions: { throw: true } });
    },
    invalidates: () => authQueryKeys.myAccounts(),
});
