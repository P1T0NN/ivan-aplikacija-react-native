// REACT NATIVE IMPORTS
import { Platform, View } from "react-native";

// EXPO IMPORTS
import { Stack, router, useLocalSearchParams } from "expo-router";
import AddIcon from "@expo/material-symbols/add.xml";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationRoleCard } from "@/components/pages/(protected)/(organization)/roles/index/organization-role-card";
import { OrganizationRolesHeader } from "@/components/pages/(protected)/(organization)/roles/index/organization-roles-header";
import { OrganizationRolesLoading } from "@/components/pages/(protected)/(organization)/roles/index/loading/organization-roles-loading";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchOrganizationRolesQuery } from "@/features/organizations/queries/fetchOrganizationRolesQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// The organization's roles, one page at a time (owner, default, then by name, as Rust orders them). Opened from
// "Manage roles" in the organization's Settings, so roles are only requested once the user asks for them.
// Tapping one opens it to edit or delete; the "+" in the native header creates one.
// Any member may list roles, but only manage_roles can change them, so that row only shows with it. The current
// organization says whether the user has it.
export default function OrganizationRolesPage() {
    const { t } = useTranslation();

    const { organizationId } = useLocalSearchParams<{ organizationId: string }>();

    // No search, filters or sort on this list: only pages.
    const { page, setPage } = usePagination();
    const organization = useCurrentOrganization();

    const canManageRoles = hasOrganizationPermission(organization, "manage_roles");

    const rolesQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationRolesPage(organizationId, page),
        queryFn: () => fetchOrganizationRolesQuery(organizationId, page),
        placeholderData: keepPreviousData,
        // Not without the permission: the page is only for roles that have it.
        enabled: canManageRoles,
    });

    // iOS takes SF Symbol names; Android's header only renders images, so a Material Symbols XML drawable.
    const addIcon = Platform.OS === "ios" ? "plus" : AddIcon;

    const handleCreateRole = () => {
        router.push({
            pathname: "/[organizationId]/roles/create-role",
            params: { organizationId },
        });
    };

    const screenOptions = <Stack.Screen options={{ title: t("OrganizationRolesPage.title") }} />;

    // Settings already hides "Manage roles" without manage_roles; this is the safety net if the screen is reached
    // anyway (e.g. the user's role changed while it was open).
    if (!canManageRoles) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission
                    noPermissionTitle={t("OrganizationRolesPage.noPermissionTitle")}
                    noPermissionDescription={t("OrganizationRolesPage.noPermissionDescription")}
                />
            </>
        );
    }

    return (
        <View className="flex-1 bg-background">
            {screenOptions}

            {canManageRoles && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={addIcon}
                        accessibilityLabel={t("OrganizationRolesPage.createRole")}
                        onPress={handleCreateRole}
                    />
                </Stack.Toolbar>
            )}

            <LegendListOffset
                query={rolesQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("OrganizationRolesPage.roleOne"),
                    other: t("OrganizationRolesPage.roleOther"),
                }}
                ListHeaderComponent={<OrganizationRolesHeader />}
                LoadingComponent={<OrganizationRolesLoading />}
                // Every organization has its owner and default roles, so an empty list only happens when the request failed.
                EmptyComponent={<ErrorComponent query={rolesQuery} className="pt-16" />}
                renderItem={({ item }) => <OrganizationRoleCard role={item} />}
                keyExtractor={(role) => role.id}
                recycleItems
            />
        </View>
    );
}
