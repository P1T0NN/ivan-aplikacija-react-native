// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { MyOrganizationSettingsArchiveButton } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-archive-button";
import { MyOrganizationSettingsHeader } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-header";
import { MyOrganizationSettingsJoinCode } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-join-code";
import { MyOrganizationSettingsNameForm } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-name-form/my-organization-settings-name-form";

// HOOKS
import { useCurrentOrganizationId } from "@/features/organizations/hooks/useCurrentOrganizationId";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// The organization's Settings tab. Each part shows only when Rust would allow it, so nothing leads to a 403:
// - Name and join code: edit_organization (Rust guards the join code with the same permission).
// - Delete organization: the owner only.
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
                // A tap on Save while the keyboard is open presses it, instead of only closing the keyboard.
                keyboardShouldPersistTaps="handled"
                automaticallyAdjustKeyboardInsets
                contentContainerClassName="gap-6 pb-10"
            >
                <MyOrganizationSettingsHeader organizationName={organization?.name} />

                {organization === undefined ? (
                    <Spinner size="large" className="pt-16" />
                ) : (
                    <View className="gap-8 px-5">
                        {canEditOrganization && (
                            <MyOrganizationSettingsNameForm organization={organization} />
                        )}

                        {canEditOrganization && (
                            <MyOrganizationSettingsJoinCode organization={organization} />
                        )}

                        {canArchiveOrganization && (
                            <MyOrganizationSettingsArchiveButton organization={organization} />
                        )}
                    </View>
                )}
            </ScrollView>
        </View>
    );
}
