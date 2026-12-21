// REACT NATIVE IMPORTS
import { Platform } from "react-native";

// LIBRARIES
import { onlineManager, QueryClient } from "@tanstack/react-query";
import * as Network from "expo-network";

// The one QueryClient for the whole app. Provided in src/app/_layout.tsx.
export const queryClient = new QueryClient();

// React Native has no browser "online" event: tell TanStack Query when the phone loses or regains
// its connection, so queries pause offline and refetch on reconnect. Skipped on web, where the
// browser already does this (and where API routes load this file on the server).
if (Platform.OS !== "web") {
    onlineManager.setEventListener((setOnline) => {
        let initialized = false;

        const subscription = Network.addNetworkStateListener((state) => {
            initialized = true;
            setOnline(Boolean(state.isConnected));
        });

        // Set the starting state, unless a change event already did.
        Network.getNetworkStateAsync()
            .then((state) => {
                if (!initialized) {
                    setOnline(Boolean(state.isConnected));
                }
            })
            .catch(() => {});

        return subscription.remove;
    });
}
