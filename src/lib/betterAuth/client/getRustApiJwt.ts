// LIBRARIES
import { okAsync, ResultAsync } from "neverthrow";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { RUST_API_JWT_LIFETIME_SECONDS } from "@/lib/betterAuth/config";
import { httpError, networkError } from "@/lib/neverthrow/appError";

// TYPES
import type { AppError } from "@/lib/neverthrow/appError";

// A new token is fetched this long before the old one runs out, so a request never leaves with a token that
// expires on its way to Rust.
const REFRESH_MARGIN_MILLISECONDS = 60 * 1000;

// Each token remembers the session it was made for (the stored Better Auth cookie). When the session changes
// (sign-out, another account signs in), the cookie changes and the old token is never sent again, so sign-out
// needs nothing beyond `authClient.signOut()`.
let cachedJwt: { token: string; reuseUntil: number; sessionCookie: string } | null = null;
// Several requests starting at once share one token request instead of each asking Better Auth.
let pendingJwtRequest: { request: ResultAsync<string, AppError>; sessionCookie: string } | null =
    null;

// Better Auth throws a BetterFetchError with the status (401 when signed out); without one, the request never
// reached the server.
function toAppError(error: unknown): AppError {
    if (
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        typeof error.status === "number"
    ) {
        return httpError(error.status, error);
    }

    return networkError(error);
}

function requestJwt(sessionCookie: string): ResultAsync<string, AppError> {
    // The lifetime counts from now on this phone, not from the token's `exp`, so a wrong phone clock doesn't matter.
    const reuseUntil =
        Date.now() + RUST_API_JWT_LIFETIME_SECONDS * 1000 - REFRESH_MARGIN_MILLISECONDS;

    return ResultAsync.fromPromise(authClient.token({ fetchOptions: { throw: true } }), toAppError)
        .map(({ token }) => {
            cachedJwt = { token, reuseUntil, sessionCookie };
            pendingJwtRequest = null;
            return token;
        })
        .mapErr((error) => {
            pendingJwtRequest = null;
            return error;
        });
}

/**
 * The signed-in user's JWT for the Rust server, reused until shortly before it expires or the session changes.
 * App only. An `http` 401 error when nobody is signed in.
 */
export function getRustApiJwt(): ResultAsync<string, AppError> {
    return ResultAsync.fromSafePromise(authClient.getCookie()).andThen((sessionCookie) => {
        const isCachedJwtUsable =
            cachedJwt?.sessionCookie === sessionCookie && Date.now() < cachedJwt.reuseUntil;

        if (cachedJwt && isCachedJwtUsable) return okAsync(cachedJwt.token);

        if (pendingJwtRequest?.sessionCookie !== sessionCookie) {
            pendingJwtRequest = { request: requestJwt(sessionCookie), sessionCookie };
        }

        return pendingJwtRequest.request;
    });
}

// Forgets the cached token, so the next request fetches a new one. Only for rustApiFetch, when Rust refuses the
// token (keys rotated, or it expired early); sign-out doesn't need it.
export function clearRustApiJwt() {
    cachedJwt = null;
}
