import AppTabs from "@/components/expo-components/app-tabs";

// The signed-in app's tab bar (Home, Explore, Organizations). Screens opened over the whole app, such as one
// organization, live next to this group in (protected), so they hide this tab bar while open.
export default function TabsLayout() {
    return <AppTabs />;
}
