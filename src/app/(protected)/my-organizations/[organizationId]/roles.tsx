// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { MyOrganizationRoleCard } from "@/components/pages/(protected)/my-organization-roles/my-organization-role-card";
import { MyOrganizationRolesHeader } from "@/components/pages/(protected)/my-organization-roles/my-organization-roles-header";
import { MyOrganizationRolesLoading } from "@/components/pages/(protected)/my-organization-roles/loading/my-organization-roles-loading";

// HOOKS
import { useCurrentOrganizationId } from "@/features/organizations/hooks/useCurrentOrganizationId";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { fetchOrganizationRolesQuery } from "@/features/organizations/queries/fetchOrganizationRolesQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// The organization's Roles tab: every role, one page at a time (owner, default, then by name, as Rust orders them).
// Tapping one opens it to edit or delete. The "+" to create one is in the native header (layout).
// Any member may list roles, but only manage_roles can change them, so the layout shows this tab only with it. The
// organization query (already loaded by the layout, so no extra request) says whether the user has it.
export default function MyOrganizationRolesPage() {
    const { t } = useTranslation();

    // From the layout, not the URL: switching tabs carries no params (useCurrentOrganizationId).
    const organizationId = useCurrentOrganizationId();

    // No search, filters or sort on this list: only pages.
    const [page, setPage] = useState(1);

    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });
    const organization = organizationQuery.data;

    const canManageRoles = organization !== undefined && hasOrganizationPermission(organization, "manage_roles");

    const rolesQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationRolesPage(organizationId, page),
        queryFn: () => fetchOrganizationRolesQuery(organizationId, page),
        placeholderData: keepPreviousData,
        // Not before the organization says the user may manage roles: the tab is theirs only.
        enabled: canManageRoles,
    });

    const isNotAllowed = organization !== undefined && !canManageRoles;

    // Every organization has its owner and default roles, so an empty page only happens when the request failed.
    const emptyComponent = <ErrorComponent query={rolesQuery} className="pt-16" />;

    // The layout already hides this tab without manage_roles; this is the safety net if the screen is reached anyway
    // (e.g. the user's role changed while it was open).
    if (organizationQuery.isError || isNotAllowed) {
        return (
            <OrganizationErrorOrNoPermission
                organizationQuery={organizationQuery}
                header={<MyOrganizationRolesHeader organizationName={organization?.name} />}
                noPermissionTitle={t("MyOrganizationRolesPage.noPermissionTitle")}
                noPermissionDescription={t("MyOrganizationRolesPage.noPermissionDescription")}
            />
        );
    }

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1">
            <LegendListOffset
                query={rolesQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("MyOrganizationRolesPage.roleOne"),
                    other: t("MyOrganizationRolesPage.roleOther"),
                }}
                ListHeaderComponent={
                    <MyOrganizationRolesHeader organizationName={organization?.name} />
                }
                LoadingComponent={<MyOrganizationRolesLoading />}
                EmptyComponent={emptyComponent}
                renderItem={({ item }) => <MyOrganizationRoleCard role={item} />}
                keyExtractor={(role) => role.id}
                recycleItems
            />
        </View>
    );
}
