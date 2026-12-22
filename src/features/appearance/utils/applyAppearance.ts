// REACT NATIVE IMPORTS
import { Appearance, Platform } from "react-native";

// TYPES
import type { AppAppearance } from "@/features/appearance/types/appearanceTypes";

// React Native's app-level override. NativeWind's dark: classes, useColorScheme and native UI (sheets, alerts,
// keyboard) all follow it, so this one call switches everything, instantly, without a reload.
export function applyAppearance(appearance: AppAppearance) {
    // Doesn't exist on web: `expo export --platform web` loads the root layout on the server.
    if (Platform.OS === "web") return;

    Appearance.setColorScheme(appearance === "system" ? "auto" : appearance);
}
