import { authClient } from "@/lib/betterAuth/client/authClient";

/**
 * Trades the token from the magic link for a session. Without a `callbackURL` Better Auth answers with
 * JSON instead of a redirect, so the Expo plugin stores the session cookie and the app becomes signed in.
 */
export function verifyMagicLinkMutationFn(token: string) {
    return authClient.magicLink.verify({
        query: { token },
        fetchOptions: { throw: true },
    });
}
