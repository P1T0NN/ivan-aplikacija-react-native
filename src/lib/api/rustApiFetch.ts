// LIBRARIES
import { okAsync, ResultAsync } from "neverthrow";
import { fetchJson } from "@/lib/api/fetchJson";

// TYPES
import type { AppError } from "@/lib/neverthrow/appError";

type RustApiFetchOptions = Omit<RequestInit, "body"> & {
    // Sent as JSON. Leave out for requests without a body (GET, DELETE).
    body?: unknown;
};

function getRustApiUrl(): string {
    // Expo inlines EXPO_PUBLIC_ variables at build time, so this must stay a direct `process.env.X` read.
    const rustApiUrl = process.env.EXPO_PUBLIC_RUST_API_URL;

    // A missing URL is a setup bug, not an expected failure, so it throws instead of returning an Err.
    if (!rustApiUrl) {
        throw new Error("EXPO_PUBLIC_RUST_API_URL is not set. Add it to .env and restart Expo.");
    }

    return rustApiUrl.replace(/\/+$/, "");
}

// The Authorization header: who is calling.
// On our server (Expo API routes, Better Auth) it's RUST_API_SECRET, which Rust's `/internal/...` routes require.
// In the app the secret is never set (no EXPO_PUBLIC_ prefix, so Expo doesn't bundle it), so it's the signed-in
// user's JWT instead, which Rust verifies with Better Auth's public keys.
// SYSTEM DESIGN: the JWT code is imported lazily, only when the app needs a token. A static import would pull the
// app's auth client (and React Native) into every server file that calls rustApiFetch, and the Better Auth CLI,
// which loads server/auth.ts in plain Node, can't parse React Native. The cost is one async import, which Metro
// resolves from the bundle already loaded. To go back to a static import, the server must stop importing this file.
function getAuthorization(): ResultAsync<string, AppError> {
    const internalApiSecret = process.env.RUST_API_SECRET;

    if (internalApiSecret) return okAsync(`Bearer ${internalApiSecret}`);

    return ResultAsync.fromSafePromise(import("@/lib/betterAuth/client/getRustApiJwt"))
        .andThen(({ getRustApiJwt }) => getRustApiJwt())
        .map((jwt) => `Bearer ${jwt}`);
}

// Only the app has a cached JWT; on the server there's nothing to forget.
function forgetRustApiJwt() {
    void import("@/lib/betterAuth/client/getRustApiJwt").then(({ clearRustApiJwt }) =>
        clearRustApiJwt(),
    );
}

/**
 * Calls our Rust API, from the app or from our server: `path` is added to `EXPO_PUBLIC_RUST_API_URL`,
 * `body` is sent as JSON, and the caller is identified for Rust (see getAuthorization).
 *
 *   const posts = await rustApiFetch<Post[]>(RUST_API_ROUTE_PATHS.posts.list);
 *   const created = await rustApiFetch<Post>(RUST_API_ROUTE_PATHS.posts.create, { method: "POST", body });
 */
export function rustApiFetch<T>(
    path: string,
    options: RustApiFetchOptions = {},
): ResultAsync<T, AppError> {
    const { body, headers, ...init } = options;

    const hasBody = body !== undefined;

    return getAuthorization()
        .andThen((authorization) => {
            const requestHeaders = new Headers(headers);
            requestHeaders.set("Accept", "application/json");
            requestHeaders.set("Authorization", authorization);

            if (hasBody) {
                requestHeaders.set("Content-Type", "application/json");
            }

            return fetchJson<T>(`${getRustApiUrl()}${path}`, {
                ...init,
                headers: requestHeaders,
                body: hasBody ? JSON.stringify(body) : undefined,
            });
        })
        .mapErr((error) => {
            // Rust refused the JWT (expired early, keys rotated): fetch a new one on the next request.
            const isUnauthorized = error.type === "http" && error.status === 401;

            if (isUnauthorized && !process.env.RUST_API_SECRET) forgetRustApiJwt();

            return error;
        });
}
