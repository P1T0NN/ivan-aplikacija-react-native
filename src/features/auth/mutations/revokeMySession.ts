// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// DATA
import { authQueryKeys } from "@/features/auth/data/authQueryKeysData";

/**
 * Signs the user out on one of their other devices: `mutate(sessionId)`. Better Auth only revokes by token, which the
 * app doesn't keep (fetchMySessionsQuery), so it's looked up right before. A session that's already gone is a success.
 */
export const revokeMySession = appMutationOptions({
    mutationFn: async (sessionId: string) => {
        const sessions = await authClient.listSessions({ fetchOptions: { throw: true } });
        const sessionToRevoke = sessions.find((session) => session.id === sessionId);

        if (!sessionToRevoke) return;

        const { status: isRevoked } = await authClient.revokeSession({
            token: sessionToRevoke.token,
            fetchOptions: { throw: true },
        });

        // Better Auth answers 200 with status false when the session is still there.
        if (!isRevoked) throw new Error("Better Auth did not revoke the session");
    },
    invalidates: () => authQueryKeys.mySessions(),
});
