// REACT NATIVE IMPORTS
import { useEffect } from "react";
import { AppState, Platform } from "react-native";

// LIBRARIES
import { focusManager } from "@tanstack/react-query";

// TYPES
import type { AppStateStatus } from "react-native";

// React Native has no browser "window focus" event: treat the app coming back to the foreground
// as focus, so stale queries refetch when the user returns to the app.
export function useAppFocusManager() {
    useEffect(() => {
        if (Platform.OS === "web") {
            return;
        }

        const handleAppStateChange = (status: AppStateStatus) => {
            focusManager.setFocused(status === "active");
        };

        const subscription = AppState.addEventListener("change", handleAppStateChange);

        return () => subscription.remove();
    }, []);
}
