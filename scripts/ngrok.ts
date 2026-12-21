/**
 * `bun run ngrok`: starts the Expo dev server and an ngrok tunnel to it, so Better Auth
 * (Expo API routes) is reachable at EXPO_PUBLIC_BETTER_AUTH_URL from a real phone and from Google.
 *
 * ngrok runs quietly in the background (only warnings are printed), so Expo keeps the terminal
 * and its keys (r, j, QR code). Stopping Expo stops ngrok too.
 */
import { spawn, type ChildProcess } from "node:child_process";

const EXPO_PORT = 8081;

// Bun loads .env before running this file.
const betterAuthUrl = process.env.EXPO_PUBLIC_BETTER_AUTH_URL;

if (!betterAuthUrl) {
    console.error(
        "EXPO_PUBLIC_BETTER_AUTH_URL is not set in .env (e.g. https://your-domain.ngrok-free.dev).",
    );
    process.exit(1);
}

// The tunnel uses the same domain the app and Better Auth use, so there is one place to change it.
const domain = new URL(betterAuthUrl).host;

const ngrok = spawn(
    "ngrok",
    ["http", `--url=${domain}`, String(EXPO_PORT), "--log=stdout", "--log-level=warn"],
    {
        stdio: ["ignore", "inherit", "inherit"],
    },
);

// `process.execPath` is Bun itself, so this is `bun x expo start` without needing a shell.
const expo = spawn(process.execPath, ["x", "expo", "start", "--port", String(EXPO_PORT)], {
    stdio: "inherit",
});

console.log(
    `\nngrok: https://${domain} -> localhost:${EXPO_PORT}  (Better Auth: https://${domain}/api/auth)\n`,
);

let isStopping = false;

const stopAll = (exitCode: number) => {
    if (isStopping) {
        return;
    }

    isStopping = true;
    stopProcess(ngrok);
    stopProcess(expo);
    process.exit(exitCode);
};

ngrok.on("error", (error) => {
    console.error(`Could not start ngrok (${error.message}). Is it installed and on your PATH?`);
    stopAll(1);
});

ngrok.on("exit", (code) => {
    if (!isStopping) {
        console.error(`ngrok stopped (exit code ${code}). Stopping Expo too.`);
        stopAll(code ?? 1);
    }
});

expo.on("exit", (code) => stopAll(code ?? 0));

process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));

function stopProcess(child: ChildProcess) {
    if (child.exitCode === null && !child.killed) {
        child.kill();
    }
}
