// REACT NATIVE IMPORTS
import { AppState } from "react-native";

// Runs `callback` once, the next time the app comes back to the foreground, e.g. from the phone's browser. Call it before
// leaving the app. Not a hook, so it still runs if the component that left is gone by then. Returns a function that cancels it.
export function onNextAppActive(callback: () => void) {
    const subscription = AppState.addEventListener("change", (status) => {
        if (status !== "active") return;

        subscription.remove();
        callback();
    });

    return () => subscription.remove();
}
