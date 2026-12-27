# Impulso

A mobile app for recording what your team sells, with teams, roles and monthly leaderboards. Built with Expo (React Native).
The API is a separate Rust server; sign-in (Better Auth) runs in this project's own API routes (`src/app/api/`).

## Start

1. Install the packages: `bun install`
2. Create `.env` with:
   - `DATABASE_URL`
   - `BETTER_AUTH_SECRET`
   - `EXPO_PUBLIC_BETTER_AUTH_URL`: where the phone reaches this project's API routes
   - `EXPO_PUBLIC_RUST_API_URL`: where the phone reaches the Rust server
   - `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
   - `RUST_API_SECRET`: the same as the Rust server's
3. Start the Rust server.
4. Start the app: `bun run start`, or `bun run ngrok` to also open the tunnel a real phone and Google sign-in need.

## Before you commit

```bash
bunx tsc --noEmit
bunx expo lint
```

The rules for this code are in [docs/CodingRules.md](docs/CodingRules.md).
