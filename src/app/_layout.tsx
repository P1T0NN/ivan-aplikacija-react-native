import "@/global.css";
import "@/lib/i18n";
// Translated, human-readable Zod errors for the whole app. Must load before any schema is used.
import "@/lib/zod/zodConfig";

// REACT IMPORTS
import { useState } from "react";

// EXPO IMPORTS
import { GoogleSans_500Medium } from "@expo-google-fonts/google-sans/500Medium";
import { useFonts } from "expo-font";
import { Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

// LIBRARIES
import { PortalHost } from "@rn-primitives/portal";
import { useTanStackQueryDevTools } from "@rozenite/tanstack-query-plugin";
import { QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Toaster } from "sonner-native";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { NAV_THEME } from "@/lib/theme";
import { queryClient } from "@/lib/tanstackQuery/queryClient";
import { useAppFocusManager } from "@/lib/tanstackQuery/useAppFocusManager";

// COMPONENTS
import { AnimatedSplashOverlay } from "@/components/expo-components/animated-icon";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { applyAppearance } from "@/features/appearance/utils/applyAppearance";
import { getSavedAppearance } from "@/features/appearance/utils/getSavedAppearance";

// The native splash stays up until the session and fonts are ready (AnimatedSplashOverlay hides it),
// so a signed-in user never sees the login screen flash.
SplashScreen.preventAutoHideAsync();

// Before the first render, so a dark pick never flashes light.
applyAppearance(getSavedAppearance());

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const navTheme = NAV_THEME[colorScheme];
    const { data: session, isPending: isSessionPending } = authClient.useSession();
    const [areFontsLoaded] = useFonts({ GoogleSans_500Medium });

    useAppFocusManager();
    // Dev-only TanStack Query panel in React Native DevTools; does nothing in production builds.
    useTanStackQueryDevTools(queryClient);

    // Better Auth sets `isPending` again on every refetch while signed out (e.g. right after signing in with
    // a code). Only the first load may hold the splash, or the whole app would unmount on each refetch.
    const [hasLoadedSession, setHasLoadedSession] = useState(false);

    if (!isSessionPending && !hasLoadedSession) {
        setHasLoadedSession(true);
    }

    const isReady = hasLoadedSession && areFontsLoaded;
    const isSignedIn = Boolean(session);

    return (
        // Gesture root for the whole app; sonner-native needs it to swipe toasts away.
        <GestureHandlerRootView style={{ flex: 1 }}>
            <QueryClientProvider client={queryClient}>
                <ThemeProvider value={navTheme}>
                    {isReady && (
                        <>
                            {/* Signed out, only (unprotected) exists (login, register); signed in, only
                            (protected). When the session changes, Expo Router moves to the first screen that is allowed. */}
                            <Stack screenOptions={{ headerShown: false }}>
                                <Stack.Protected guard={isSignedIn}>
                                    <Stack.Screen name="(protected)" />
                                </Stack.Protected>

                                <Stack.Protected guard={!isSignedIn}>
                                    <Stack.Screen name="(unprotected)" />
                                </Stack.Protected>
                            </Stack>

                            <AnimatedSplashOverlay />
                        </>
                    )}
                    <PortalHost />
                    {/* After everything else so toasts show above every screen, sheet and portal. */}
                    <Toaster theme={colorScheme} />
                </ThemeProvider>
            </QueryClientProvider>
        </GestureHandlerRootView>
    );
}
