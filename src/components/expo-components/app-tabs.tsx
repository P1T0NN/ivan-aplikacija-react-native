// EXPO IMPORTS
import { NativeTabs } from "expo-router/native-tabs";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// Native tab bar for the signed-in app: Home, Organizations and Profile. NativeTabs takes colors as props (no
// className), so they come from THEME. Its text is under `AppTabs` (this component's name), since
// components/expo-components/ has no namespace rule of its own.
export default function AppTabs() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <NativeTabs
            backgroundColor={theme.background}
            indicatorColor={theme.muted}
            // The open tab's icon, then its label. Without a color for the icon, iOS makes it blue.
            tintColor={theme.primary}
            labelStyle={{ selected: { color: theme.primary } }}
        >
            <NativeTabs.Trigger name="index">
                <NativeTabs.Trigger.Label>{t("AppTabs.home")}</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                    src={require("@/assets/images/tabIcons/home.png")}
                    renderingMode="template"
                />
            </NativeTabs.Trigger>

            {/* A list screen: keeps the tab bar opaque when the list is scrolled to its end. */}
            <NativeTabs.Trigger name="my-organizations" disableTransparentOnScrollEdge>
                <NativeTabs.Trigger.Label>{t("AppTabs.organizations")}</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                    sf={{ default: "building.2", selected: "building.2.fill" }}
                    md="corporate_fare"
                />
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="profile">
                <NativeTabs.Trigger.Label>{t("AppTabs.profile")}</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon
                    sf={{ default: "person.crop.circle", selected: "person.crop.circle.fill" }}
                    md="account_circle"
                />
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}
