// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { OrganizationSettingsYouDetails } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-you-tab/organization-settings-you-details";
import { OrganizationSettingsYouHero } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-you-tab/organization-settings-you-hero";
import { OrganizationSettingsYouLeave } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-you-tab/organization-settings-you-leave";
import { OrganizationSettingsYouPermissions } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-you-tab/organization-settings-you-permissions";

// The "You" part of Settings: the user's place in the organization (role, what that role lets them do, and leaving).
// Every member has it.
export function OrganizationSettingsYouTab() {
    return (
        <View className="gap-8">
            <OrganizationSettingsYouHero />

            <View className="gap-6 px-5">
                <OrganizationSettingsYouDetails />
                <OrganizationSettingsYouPermissions />
                <OrganizationSettingsYouLeave />
            </View>
        </View>
    );
}
