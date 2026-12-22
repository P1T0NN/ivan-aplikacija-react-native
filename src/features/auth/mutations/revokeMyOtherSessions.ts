// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// DATA
import { authQueryKeys } from "@/features/auth/data/authQueryKeysData";

// Signs the user out on every device except this one (Better Auth knows this one from the request's cookie).
export const revokeMyOtherSessions = appMutationOptions({
    mutationFn: async () => {
        await authClient.revokeOtherSessions({ fetchOptions: { throw: true } });
    },
    invalidates: () => authQueryKeys.mySessions(),
});
