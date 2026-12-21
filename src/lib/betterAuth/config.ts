// How long a JWT for the Rust server stays valid. The server signs tokens with this lifetime (jwt plugin in
// server/auth.ts) and the app reuses one until shortly before it runs out (client/getRustApiJwt.ts).
export const RUST_API_JWT_LIFETIME_SECONDS = 15 * 60; // 15 minutes
