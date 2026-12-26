// EXPO IMPORTS
import { Stack } from "expo-router";

// COMPONENTS
import { CurrentOrganizationProvider } from "@/features/organizations/components/current-organization-provider/current-organization-provider";
import { LeaderboardAwardMessage } from "@/features/leaderboards/components/leaderboard-award-message/leaderboard-award-message";

// TYPES
import type { ComponentProps } from "react";

type ScreenLayout = NonNullable<ComponentProps<typeof Stack>["screenLayout"]>;

// Wraps every screen of the Stack below. Those inside an organization (its tabs, and the screens opened over them) get
// the organization from CurrentOrganizationProvider, so all of them can call useCurrentOrganization().
// SYSTEM DESIGN: here, and not in the organization's tabs layout, because the screens opened over the tabs are siblings of
// the tabs in this Stack, not children, so a context set there wouldn't reach them. A layout in [organizationId] would
// reach both, but needs a Stack of its own, whose first screen has no "<". The cost: `screenLayout` is React Navigation's
// prop, which Expo Router passes on but doesn't document.
const renderScreenLayout: ScreenLayout = ({ route, children }) => {
    if (!route.name.startsWith("(organization)/")) return children;

    // Every route in (organization) is under [organizationId], so the param is always there.
    const { organizationId } = route.params as { organizationId: string };

    return (
        <CurrentOrganizationProvider organizationId={organizationId}>
            {children}
        </CurrentOrganizationProvider>
    );
};

// Everything in (protected) is signed-in only: the root layout guards this group with `Stack.Protected`.
// A Stack with two kinds of screens, one folder each: the app with its tab bar ((tabs)), and everything inside one
// organization ((organization)), pushed over the whole app. record-sale.tsx is
// neither: it's opened from both, so it's pushed over whichever is open. Where a new route goes: docs/CodingRules.md, "Routes".
// Neither (organization) nor its [organizationId] has a _layout.tsx, on purpose: their screens belong to this Stack, so
// "<" can pop back to the app. With a Stack of their own, the first screen would have no "<". Only the organization's
// tabs have a layout, in [organizationId]/(tabs): anything under a tab bar's layout becomes a tab.
// One organization is pushed over the app because it has its own tab bar: native tabs can't be nested inside
// other native tabs, and pushing it here replaces the app's tab bar with the organization's while it is open.
export default function AppLayout() {
    return (
        // For every screen pushed over the app, so a new one needs no <Stack.Screen> here:
        // - title "": a screen sets its own once it renders, or none when its hero shows the name. Without it, the header
        //   would show the route's name, also while the organization is loading or failed to.
        // - "minimal": the back button is only the arrow, without the previous screen's name (iOS would show "(tabs)").
        <>
            <Stack
                screenLayout={renderScreenLayout}
                screenOptions={{ title: "", headerBackButtonDisplayMode: "minimal" }}
            >
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack>

            {/* "You won", over whichever screen is open. */}
            <LeaderboardAwardMessage />
        </>
    );
}
