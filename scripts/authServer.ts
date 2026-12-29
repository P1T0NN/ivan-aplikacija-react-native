/**
 * `bun run auth:start`: the sign-in server (Better Auth), as it runs on Render at EXPO_PUBLIC_BETTER_AUTH_URL.
 * It answers only /api/auth/..., the same as the API route src/app/api/auth/[...all]+api.ts, which does this job on the PC
 * (`bun run ngrok`). The app's screens aren't part of it: those are in the app on people's phones.
 *
 * SYSTEM DESIGN: it runs lib/betterAuth/server/auth.ts directly instead of `expo export`, which also loads every screen on
 * the server, where some native libraries (sonner-native) crash. The cost: another API route in src/app/api would have to be
 * added here too. Accepted because everything else is in the Rust server.
 */
import { createServer } from "node:http";

import { toNodeHandler } from "better-auth/node";

const AUTH_PATH = "/api/auth/";

const REQUIRED_ENV_VARIABLES = [
    "DATABASE_URL",
    "BETTER_AUTH_SECRET",
    "EXPO_PUBLIC_BETTER_AUTH_URL",
    "EXPO_PUBLIC_RUST_API_URL",
    "GOOGLE_CLIENT_ID",
    "GOOGLE_CLIENT_SECRET",
    "RUST_API_SECRET",
];

// Checked first, so a forgotten setting stops the deploy and says its name, instead of breaking sign-in later.
const missingEnvVariables = REQUIRED_ENV_VARIABLES.filter((name) => !process.env[name]);

if (missingEnvVariables.length > 0) {
    console.error(`Missing environment variables: ${missingEnvVariables.join(", ")}`);
    process.exit(1);
}

// Loaded only now, because it reads those variables right away.
const { auth } = await import("@/lib/betterAuth/server/auth");

const handleAuthRequest = toNodeHandler(auth);

const server = createServer((request, response) => {
    if (!request.url?.startsWith(AUTH_PATH)) {
        response.writeHead(404).end();
        return;
    }

    handleAuthRequest(request, response).catch((error: unknown) => {
        console.error(error);

        if (!response.headersSent) response.writeHead(500);
        response.end();
    });
});

// Render sets PORT. 0.0.0.0 makes it reachable from outside the machine.
const port = Number(process.env.PORT ?? 3000);

server.listen(port, "0.0.0.0", () => {
    console.log(`Sign-in server is running on port ${port}`);
});
