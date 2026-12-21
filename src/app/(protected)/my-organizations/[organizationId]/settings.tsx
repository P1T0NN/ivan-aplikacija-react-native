// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { MyOrganizationSettingsDangerZone } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-danger-zone";
import { MyOrganizationSettingsDetails } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-details";
import { MyOrganizationSettingsHeader } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-header";
import { MyOrganizationSettingsJoinCode } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-join-code";

// HOOKS
import { useCurrentOrganizationId } from "@/features/organizations/hooks/useCurrentOrganizationId";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// The organization's Settings tab, read-only except for its actions. Each part shows only when Rust would allow it,
// so nothing leads to a 403:
// - Details (name and link): everyone who can open Settings. "Edit" in the header (layout) opens Edit Organization,
//   with edit_organization.
// - Join code: edit_organization (Rust guards the join code with the same permission).
// - Danger zone (delete organization): the owner only.
// The layout hides this tab from a role with neither; if the screen is reached anyway (e.g. the role changed while it
// was open), it says "no access" instead of an empty screen. The organization query is already loaded by the layout,
// so this is no extra request.
export default function MyOrganizationSettingsPage() {
    const { t } = useTranslation();

    // From the layout, not the URL: switching tabs carries no params (useCurrentOrganizationId).
    const organizationId = useCurrentOrganizationId();

    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });
    const organization = organizationQuery.data;

    const canEditOrganization =
        organization !== undefined && hasOrganizationPermission(organization, "edit_organization");
    const canArchiveOrganization = organization !== undefined && organization.isOwner;
    const isNotAllowed = organization !== undefined && !canEditOrganization && !canArchiveOrganization;

    if (organizationQuery.isError || isNotAllowed) {
        return (
            <OrganizationErrorOrNoPermission
                organizationQuery={organizationQuery}
                header={<MyOrganizationSettingsHeader organizationName={organization?.name} />}
                noPermissionTitle={t("MyOrganizationSettingsPage.noPermissionTitle")}
                noPermissionDescription={t("MyOrganizationSettingsPage.noPermissionDescription")}
            />
        );
    }

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1 bg-background">
            <ScrollView
                contentInsetAdjustmentBehavior="automatic"
                contentContainerClassName="gap-6 pb-10"
            >
                <MyOrganizationSettingsHeader organizationName={organization?.name} />

                {organization === undefined ? (
                    <Spinner size="large" className="pt-16" />
                ) : (
                    <View className="gap-8 px-5">
                        <MyOrganizationSettingsDetails organization={organization} />

                        {canEditOrganization && (
                            <MyOrganizationSettingsJoinCode organization={organization} />
                        )}

                        {canArchiveOrganization && (
                            <MyOrganizationSettingsDangerZone organization={organization} />
                        )}
                    </View>
                )}
            </ScrollView>
        </View>
    );
}
