const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const { withRozenite } = require("@rozenite/metro");

const config = getDefaultConfig(__dirname);

// Rozenite (TanStack Query panel in React Native DevTools) only runs with `bun run start:devtools`.
module.exports = withRozenite(
    withNativeWind(config, { input: "./src/global.css", inlineRem: 16 }),
    { enabled: process.env.WITH_ROZENITE === "true" },
);
