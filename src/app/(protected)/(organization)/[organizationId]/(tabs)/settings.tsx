// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// COMPONENTS
import { OrganizationSettingsHeader } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-header";
import { OrganizationSettingsOrganizationTab } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-organization-tab/organization-settings-organization-tab";
import { OrganizationSettingsSegmentedControl } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-segmented-control";
import { OrganizationSettingsYouTab } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-you-tab/organization-settings-you-tab";

// HOOKS
import { useOrganizationSettingsTab } from "@/features/organizations/hooks/useOrganizationSettingsTab";

// The organization's Settings tab, in two parts of a native segmented control:
// - You (OrganizationSettingsYouTab): every member has it.
// - Organization (OrganizationSettingsOrganizationTab): only for a role that can change something there.
// A role with nothing to change sees just You, without the control.
// Both parts read the current organization, already loaded, so switching between them requests nothing.
export default function OrganizationSettingsPage() {
    const { selectedSettingsTab, canOpenOrganizationTab } = useOrganizationSettingsTab();

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1 bg-background">
            <ScrollView
                contentInsetAdjustmentBehavior="automatic"
                contentContainerClassName="gap-6 pb-10"
            >
                <OrganizationSettingsHeader />

                {canOpenOrganizationTab && <OrganizationSettingsSegmentedControl />}

                {selectedSettingsTab === "you" && <OrganizationSettingsYouTab />}

                {selectedSettingsTab === "organization" && <OrganizationSettingsOrganizationTab />}
            </ScrollView>
        </View>
    );
}
