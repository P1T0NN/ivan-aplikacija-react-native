// First match wins, so more specific entries come first: iPhone browsers also say "Mac OS X",
// Android browsers also say "Linux", and Chrome also says "Safari".
const PLATFORMS = [
    { pattern: /iPad/, name: "iPad", isMobile: true },
    // Native iOS apps (our app, Expo Go) send "<App>/<build> CFNetwork/… Darwin/…".
    { pattern: /iPhone|CFNetwork|Darwin/, name: "iPhone", isMobile: true },
    // Native Android apps send okhttp's user agent.
    { pattern: /Android|okhttp/, name: "Android", isMobile: true },
    { pattern: /Windows/, name: "Windows", isMobile: false },
    { pattern: /Mac OS X|Macintosh/, name: "macOS", isMobile: false },
    { pattern: /Linux/, name: "Linux", isMobile: false },
];

const BROWSERS = [
    { pattern: /Edg\//, name: "Edge" },
    { pattern: /Firefox|FxiOS/, name: "Firefox" },
    { pattern: /Chrome|CriOS/, name: "Chrome" },
    { pattern: /Safari/, name: "Safari" },
];

// What a session's user agent says about the device. `browser` is null for native apps (our own), `platform` when the
// device is unknown. Native iOS apps can't be told apart from iPads.
export function getSessionDevice(userAgent: string | null) {
    const sessionUserAgent = userAgent ?? "";

    const platform = PLATFORMS.find(({ pattern }) => pattern.test(sessionUserAgent));
    // Only browsers start with "Mozilla/"; native apps never name a browser.
    const browser = sessionUserAgent.startsWith("Mozilla/")
        ? BROWSERS.find(({ pattern }) => pattern.test(sessionUserAgent))
        : undefined;

    return {
        platform: platform?.name ?? null,
        browser: browser?.name ?? null,
        isMobile: platform?.isMobile ?? false,
    };
}
