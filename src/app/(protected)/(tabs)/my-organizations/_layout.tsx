// EXPO IMPORTS
import { Stack } from "expo-router";

// The list stays under a screen that's opened from somewhere else (the app's Home, with `withAnchor`), so "<" leads to it.
export const unstable_settings = { anchor: "index" };

// The Organizations tab's own stack: the list, and the screens pushed from it (create, join).
// NativeTabs has no headers or pushed screens of its own, so each tab that needs them gets a Stack.
export default function MyOrganizationsLayout() {
    return (
        // "minimal": the back button is only the arrow. iOS otherwise writes the previous screen's name next to
        // it, and the list has no native title, so it showed "index". Android already shows only the arrow.
        <Stack screenOptions={{ headerBackButtonDisplayMode: "minimal" }}>
            {/* The list draws its own large title, so it has no native header. */}
            <Stack.Screen name="index" options={{ headerShown: false }} />
        </Stack>
    );
}
