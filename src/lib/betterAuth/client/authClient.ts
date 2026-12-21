// LIBRARIES
import { expoClient } from "@better-auth/expo/client";
import { adminClient, emailOTPClient, jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
    baseURL: getBetterAuthUrl(),
    plugins: [
        // Keeps the session in the phone's secure storage and returns from browser sign-in
        // (Google) through the app's scheme. Must match "scheme" in app.json and the server's trustedOrigins.
        expoClient({
            scheme: "reactnativeruststarter",
            storagePrefix: "reactnativeruststarter",
            storage: SecureStore,
        }),
        // Adds authClient.emailOtp.sendVerificationOtp and authClient.signIn.emailOtp: sign-in with an emailed code.
        emailOTPClient(),
        adminClient(),
        // Adds `authClient.token()`, the JWT for the Rust server. Use it through getRustApiJwt, never directly.
        jwtClient(),
    ],
});

function getBetterAuthUrl(): string {
    // Better Auth runs in the Expo API routes, not the Rust server, so it has its own URL.
    // Expo inlines EXPO_PUBLIC_ variables at build time, so this must stay a direct `process.env.X` read.
    const betterAuthUrl = process.env.EXPO_PUBLIC_BETTER_AUTH_URL;

    // A missing URL is a setup bug, so it throws instead of failing every sign-in quietly.
    if (!betterAuthUrl) {
        throw new Error("EXPO_PUBLIC_BETTER_AUTH_URL is not set. Add it to .env and restart Expo.");
    }

    return betterAuthUrl;
}
