// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SegmentedControl } from "@expo/ui/community/segmented-control";

// LIBRARIES
import { useTranslation } from "react-i18next";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useOrganizationSettingsTab } from "@/features/organizations/hooks/useOrganizationSettingsTab";

// TYPES
import type { NativeSegmentedControlChangeEvent } from "@expo/ui/community/segmented-control";
import type { OrganizationSettingsTab } from "@/features/organizations/types/organizationsTypes";

// In segment order.
const SETTINGS_TABS: OrganizationSettingsTab[] = ["you", "organization"];

// Switches Settings between You and Organization. Only for a role that may open Organization (the screen decides).
export function OrganizationSettingsSegmentedControl() {
    const { t } = useTranslation();

    const colorScheme = useColorScheme();
    const { selectedSettingsTab, setSelectedSettingsTab } = useOrganizationSettingsTab();

    const segmentLabels = SETTINGS_TABS.map((settingsTab) => t(`OrganizationSettingsPage.OrganizationSettingsSegmentedControl.${settingsTab}`));
    const selectedSegmentIndex = SETTINGS_TABS.indexOf(selectedSettingsTab);

    const handleTabChange = (event: NativeSegmentedControlChangeEvent) => {
        setSelectedSettingsTab(SETTINGS_TABS[event.nativeEvent.selectedSegmentIndex]);
    };

    return (
        <View className="px-5">
            <SegmentedControl
                values={segmentLabels}
                selectedIndex={selectedSegmentIndex}
                onChange={handleTabChange}
                appearance={colorScheme}
                accessibilityLabel={t("OrganizationSettingsPage.OrganizationSettingsSegmentedControl.accessibilityLabel")}
            />
        </View>
    );
}
