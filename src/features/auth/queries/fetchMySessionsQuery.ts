// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";

// TYPES
import type { UserSession } from "@/features/auth/types/authTypes";

/**
 * Every device the signed-in user is signed in on, most recently used first. Better Auth's answer includes each
 * session's token; it's dropped here, so tokens never sit in the query cache. Pass as `queryFn`: it throws on failure.
 */
export async function fetchMySessionsQuery(): Promise<UserSession[]> {
    const sessions = await authClient.listSessions({ fetchOptions: { throw: true } });

    return sessions
        .map((session) => ({
            id: session.id,
            userAgent: session.userAgent ?? null,
            ipAddress: session.ipAddress || null,
            updatedAt: new Date(session.updatedAt).toISOString(),
        }))
        .sort((first, second) => second.updatedAt.localeCompare(first.updatedAt));
}
