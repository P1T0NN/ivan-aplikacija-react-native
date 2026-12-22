// How long a JWT for the Rust server stays valid. The server signs tokens with this lifetime (jwt plugin in
// server/auth.ts) and the app reuses one until shortly before it runs out (client/getRustApiJwt.ts).
export const RUST_API_JWT_LIFETIME_SECONDS = 15 * 60; // 15 minutes

// How long a device signed out from Profile → Devices can keep working: its session is gone at once, but Rust accepts
// the JWT it already has until that expires. Shown in the "Sign out" dialogs.
export const SESSION_REVOKE_DELAY_IN_MINUTES = Math.ceil(RUST_API_JWT_LIFETIME_SECONDS / 60);

// Sign-in codes (emailOTP plugin in server/auth.ts). The sign-in screen shows the expiry, so both read it from here.
export const SIGN_IN_CODE_LENGTH = 6;
export const SIGN_IN_CODE_EXPIRES_IN_MINUTES = 10;
// Wrong codes allowed before the code stops working and a new one must be sent.
export const SIGN_IN_CODE_ALLOWED_ATTEMPTS = 5;

// The request header the app puts its language in when it asks for a sign-in code. emailOTP has no metadata
// field for it, so the server reads the language from here for Rust's email.
export const APP_LOCALE_HEADER = "x-app-locale";
