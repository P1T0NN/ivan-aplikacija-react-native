// EXPO IMPORTS
import { Stack } from "expo-router";

// Everything in (protected) is signed-in only: the root layout guards this group with `Stack.Protected`.
// A Stack with two kinds of screens: the app with its tab bar ((tabs)), and screens pushed over the whole app.
// One organization is pushed over the app because it has its own tab bar: native tabs can't be nested inside
// other native tabs, and pushing it here replaces the app's tab bar with the organization's while it is open.
export default function AppLayout() {
    return (
        <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

            {/* The organization page shows its name in its hero, so the header only keeps the "<" back button,
            which pops back to the My Organizations list. "minimal": only the arrow, without the previous screen's
            name (iOS would show "(tabs)"). */}
            <Stack.Screen
                name="my-organizations/[organizationId]"
                options={{ title: "", headerBackButtonDisplayMode: "minimal" }}
            />

            {/* One member, pushed over the organization the same way (its Members tab has no stack of its own, which
            would add a second header under this one). The hero shows the name, so only the "<" back button, which
            pops back to the members list. */}
            <Stack.Screen
                name="organization-members/[organizationId]/[userId]"
                options={{ title: "", headerBackButtonDisplayMode: "minimal" }}
            />

            {/* Opened from the Members tab (its pending card and its "+"), pushed over the organization the same way.
            Each screen sets its own translated title; "<" pops back to the members list. */}
            <Stack.Screen
                name="organization-members/[organizationId]/join-requests-and-invitations"
                options={{ headerBackButtonDisplayMode: "minimal" }}
            />
            <Stack.Screen
                name="organization-members/[organizationId]/invite-member"
                options={{ headerBackButtonDisplayMode: "minimal" }}
            />

            {/* Opened from the Roles tab (its "+" and its cards), pushed over the organization the same way. Each
            screen sets its own translated title; "<" pops back to the roles list. */}
            <Stack.Screen
                name="organization-roles/[organizationId]/create-role"
                options={{ headerBackButtonDisplayMode: "minimal" }}
            />
            <Stack.Screen
                name="organization-roles/[organizationId]/[roleId]"
                options={{ headerBackButtonDisplayMode: "minimal" }}
            />

            {/* Opened from "Edit" on the organization's Settings tab, pushed over the organization the same way. It sets
            its own translated title; "<" pops back to Settings. */}
            <Stack.Screen
                name="organization-settings/[organizationId]/edit-organization"
                options={{ headerBackButtonDisplayMode: "minimal" }}
            />
        </Stack>
    );
}
