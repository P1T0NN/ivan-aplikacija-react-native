// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { OrganizationSettingsDangerZone } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-organization-tab/organization-settings-danger-zone";
import { OrganizationSettingsDetails } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-organization-tab/organization-settings-details";
import { OrganizationSettingsJoinCode } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-organization-tab/organization-settings-join-code";
import { OrganizationSettingsManage } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-organization-tab/organization-settings-manage";
import { OrganizationSettingsSubscription } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-organization-tab/organization-settings-subscription";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// The "Organization" part of Settings, only for a role that can change something there (the screen decides). Each section
// shows only when Rust would allow it, so nothing leads to a 403: details (name, link and time zone; "Edit" in the
// header, from the layout, with edit_organization), join code (edit_organization), "Manage roles" (manage_roles) and "Manage sale
// fields" (edit_organization) in one card, which checks both itself, subscription (the owner: nobody else may see anything
// about money), danger zone (the owner).
export function OrganizationSettingsOrganizationTab() {
    const organization = useCurrentOrganization();

    const canEditOrganization = hasOrganizationPermission(organization, "edit_organization");
    const canManageSubscription = organization.isOwner;
    const canArchiveOrganization = organization.isOwner;

    return (
        <View className="gap-8 px-5">
            <OrganizationSettingsDetails />

            {canEditOrganization && <OrganizationSettingsJoinCode />}

            <OrganizationSettingsManage />

            {canManageSubscription && <OrganizationSettingsSubscription />}

            {canArchiveOrganization && <OrganizationSettingsDangerZone />}
        </View>
    );
}
