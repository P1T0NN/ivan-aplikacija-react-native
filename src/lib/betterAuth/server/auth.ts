// LIBRARIES
import { expo } from "@better-auth/expo";
import { betterAuth } from "better-auth";
import { admin, jwt, magicLink } from "better-auth/plugins";
import { Pool } from "pg";
import { sendMagicLinkEmail } from "@/features/emails/mutations/sendMagicLinkEmail";
import { EXPO_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { RUST_API_JWT_LIFETIME_SECONDS } from "@/lib/betterAuth/config";

const isDevelopment = process.env.NODE_ENV !== "production";

export const auth = betterAuth({
    // One URL for the server and the app (the app can only read EXPO_PUBLIC_ variables).
    baseURL: process.env.EXPO_PUBLIC_BETTER_AUTH_URL,

    database: new Pool({
        connectionString: process.env.DATABASE_URL,
    }),

    // The app returns from browser sign-in (Google) through its deep link scheme (app.json "scheme").
    // `exp://` is Expo Go's scheme and is only trusted in development.
    trustedOrigins: [
        "reactnativeruststarter://",
        ...(isDevelopment ? ["exp://", "exp://**", "exp://192.168.*.*:*/**"] : []),
    ],

    socialProviders: {
        // Redirect URI to register in Google Cloud: {EXPO_PUBLIC_BETTER_AUTH_URL}/api/auth/callback/google
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },

    plugins: [
        // Makes Better Auth work with the native app (deep links, cookies without a browser).
        expo(),

        // Adds role, ban and impersonation columns: run the Better Auth migration after adding it.
        admin(),

        // Signs short-lived JWTs that the app sends to the Rust server (`Authorization: Bearer …`). Adds the
        // `jwks` table: run the Better Auth migration after adding it. The app gets one from GET /api/auth/token;
        // Rust checks it offline with the public keys at GET /api/auth/jwks (EdDSA / Ed25519 by default).
        // SYSTEM DESIGN: Rust trusts a token until it expires, without asking the database, so a sign-out, ban
        // or role change reaches Rust up to RUST_API_JWT_LIFETIME_SECONDS late. Accepted because the lifetime is
        // short and Rust skips a session query on every request. Shorten the lifetime, or have Rust check the
        // database for sensitive routes, if that delay is too long.
        jwt({
            jwt: {
                // Rust must check both. Set explicitly so changing the defaults can't silently break it.
                issuer: process.env.EXPO_PUBLIC_BETTER_AUTH_URL,
                audience: process.env.EXPO_PUBLIC_BETTER_AUTH_URL,
                // A string: "900s" means 900 seconds from now. A plain number would be used as the `exp` timestamp
                // itself (900 → 1970), so every token would arrive already expired.
                expirationTime: `${RUST_API_JWT_LIFETIME_SECONDS}s`,
                // `sub` is the user id (Better Auth's default). Only the role is added, so no private data
                // (email, name) travels in a token that anyone holding it can decode.
                definePayload: ({ user }) => ({ role: user.role ?? null }),
            },
        }),

        // The Rust server sends the email. The app calls it through `sendMagicLinkMutation`, which passes the
        // app's language in `metadata.locale` and its deep link (`/magic-link`) as `callbackURL`.
        magicLink({
            sendMagicLink: async ({ email, url, token, metadata }) => {
                // `metadata` comes from the app, so only a string is passed on as the locale.
                const locale = typeof metadata?.locale === "string" ? metadata.locale : undefined;

                // Better Auth's `url` would sign in the browser, not the app. The email links to our own
                // route instead, which forwards the phone to the app with the token (src/app/api/magic-link+api.ts).
                const appLink = new URL(url).searchParams.get("callbackURL");
                const emailLink = new URL(
                    EXPO_API_ROUTE_PATHS.magicLink,
                    process.env.EXPO_PUBLIC_BETTER_AUTH_URL,
                );
                emailLink.searchParams.set("token", token);

                if (appLink) {
                    emailLink.searchParams.set("callbackURL", appLink);
                }

                await sendMagicLinkEmail({ email, url: emailLink.toString(), locale });
            },
        }),
    ],
});
