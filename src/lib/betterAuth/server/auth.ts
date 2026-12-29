// LIBRARIES
import { expo } from "@better-auth/expo";
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { admin, emailOTP, jwt } from "better-auth/plugins";
import { Pool } from "pg";
import { sendSignInCodeEmail } from "@/features/emails/mutations/sendSignInCodeEmail";
import {
    APP_LOCALE_HEADER,
    RUST_API_JWT_LIFETIME_SECONDS,
    SIGN_IN_CODE_ALLOWED_ATTEMPTS,
    SIGN_IN_CODE_EXPIRES_IN_MINUTES,
    SIGN_IN_CODE_LENGTH,
} from "@/lib/betterAuth/config";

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
        "pulsoup://",
        ...(isDevelopment ? ["exp://", "exp://**", "exp://192.168.*.*:*/**"] : []),
    ],

    socialProviders: {
        // Redirect URI to register in Google Cloud: {EXPO_PUBLIC_BETTER_AUTH_URL}/api/auth/callback/google
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
            // Ask which Google account every time, so connecting one on Profile never silently picks the last used.
            prompt: "select_account",
        },
    },

    account: {
        accountLinking: {
            // SYSTEM DESIGN: a signed-in user may connect a Google account with another email than theirs (Profile →
            // Sign-in methods), then sign in with it. Linking needs both their session and that Google account, and
            // Better Auth refuses one that another user already has. Remove this to require the same email.
            allowDifferentEmails: true,
            // Signing in with a code has no account row, so Google is usually the only one, and Better Auth refuses
            // to disconnect the last one. Safe here: a code to their email always works.
            allowUnlinkingAll: true,
        },
    },

    session: {
        // SYSTEM DESIGN: Better Auth only lists devices and disconnects accounts for sessions younger than a day
        // (SESSION_NOT_FRESH), but phone users stay signed in for weeks, so Devices and Disconnect would stop working
        // on day two. 0 turns that age check off. The cost: someone holding a stolen, older session can use those too.
        // Accepted because they are already signed in as the user by then. Remove it to require a recent sign-in.
        freshAge: 0,
    },

    advanced: {
        ipAddress: {
            // Where the user's IP address comes from, for the limit on sign-in attempts and the Devices screen. Render is behind
            // Cloudflare, which always sets this header itself, so nobody can send a made-up address. Without it, all users
            // would share one limit. On the PC, ngrok sends the other one.
            ipAddressHeaders: [isDevelopment ? "x-forwarded-for" : "cf-connecting-ip"],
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

        // Signing in (and up) with a 6-digit code from an email: the app asks for a code (sendSignInCode), the user types
        // it, and signIn.emailOtp signs them in, creating the account (with the name from the sign-up form) if the
        // email is new. No links: nothing to open on the phone, and it works when the email is read on another device.
        // The Rust server sends the email, in the language the app put in the APP_LOCALE_HEADER header.
        emailOTP({
            otpLength: SIGN_IN_CODE_LENGTH,
            expiresIn: SIGN_IN_CODE_EXPIRES_IN_MINUTES * 60,
            allowedAttempts: SIGN_IN_CODE_ALLOWED_ATTEMPTS,
            // Only the code's hash is saved, so a leaked database row can't be used to sign in.
            storeOTP: "hashed",
            sendVerificationOTP: async ({ email, otp, type }, ctx) => {
                // The app only asks for sign-in codes. Rust's email only says "sign in", so refuse anything else
                // (email verification, password reset) rather than send a misleading email.
                if (type !== "sign-in") {
                    throw new APIError("BAD_REQUEST", { message: "Only sign-in codes are sent" });
                }

                const locale = ctx?.request?.headers.get(APP_LOCALE_HEADER) ?? undefined;

                await sendSignInCodeEmail({
                    email,
                    code: otp,
                    expiresInMinutes: SIGN_IN_CODE_EXPIRES_IN_MINUTES,
                    locale,
                });
            },
        }),
    ],
});
