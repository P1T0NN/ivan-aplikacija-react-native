// EXPO IMPORTS
import { NativeTabs } from "expo-router/native-tabs";

// LIBRARIES
import { THEME } from "@/lib/theme";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// Native tab bar for the signed-in app. NativeTabs takes colors as props (no className), so they come from THEME.
export default function AppTabs() {
    const theme = THEME[useColorScheme()];

    return (
        <NativeTabs
            backgroundColor={theme.background}
            indicatorColor={theme.muted}
            labelStyle={{ selected: { color: theme.foreground } }}
        >
            <NativeTabs.Trigger name="index">
                <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                    src={require("@/assets/images/tabIcons/home.png")}
                    renderingMode="template"
                />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="explore">
                <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                    src={require("@/assets/images/tabIcons/explore.png")}
                    renderingMode="template"
                />
            </NativeTabs.Trigger>

            {/* A list screen: keeps the tab bar opaque when the list is scrolled to its end. */}
            <NativeTabs.Trigger name="my-organizations" disableTransparentOnScrollEdge>
                <NativeTabs.Trigger.Label>Organizations</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                    sf={{ default: "building.2", selected: "building.2.fill" }}
                    md="corporate_fare"
                />
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}
