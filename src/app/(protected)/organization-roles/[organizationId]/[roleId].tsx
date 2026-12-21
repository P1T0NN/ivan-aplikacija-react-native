// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// EXPO IMPORTS
import { Stack, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationRoleDeleteButton } from "@/components/pages/(protected)/organization-role/organization-role-delete-button";
import { OrganizationRoleForm } from "@/components/pages/(protected)/organization-role/organization-role-form";
import { OrganizationRoleNotFound } from "@/components/pages/(protected)/organization-role/organization-role-not-found";
import { OrganizationRoleOwnerNotice } from "@/components/pages/(protected)/organization-role/organization-role-owner-notice";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { fetchOrganizationRoleQuery } from "@/features/organizations/queries/fetchOrganizationRoleQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { getErrorStatus } from "@/features/errors/utils/getErrorMessageKey";
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// One role of the organization, opened from its card on the Roles tab (only with manage_roles):
// - The owner role: read-only, it has every permission and only an ownership transfer gives it to someone else.
// - The default role (the one new members get): rename it and change its permissions, but not delete it.
// - A custom role: rename, change permissions, delete.
// Pushed over the organization (see app/(protected)/_layout.tsx), so "<" goes back to the roles list. Opened by its
// URL, so both ids come as route params.
export default function OrganizationRolePage() {
    const { t } = useTranslation();

    const { organizationId, roleId } = useLocalSearchParams<{
        organizationId: string;
        roleId: string;
    }>();

    // The signed-in user's permissions decide whether they may change roles. Already cached by the organization's
    // layout, so no extra request.
    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });
    const organization = organizationQuery.data;

    const canManageRoles =
        organization !== undefined && hasOrganizationPermission(organization, "manage_roles");

    const roleQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationRole(organizationId, roleId),
        queryFn: () => fetchOrganizationRoleQuery(organizationId, roleId),
        // Not before the organization says the user may manage roles: the form would only be refused.
        enabled: canManageRoles,
    });
    const role = roleQuery.data;

    const isNotAllowed = organization !== undefined && !canManageRoles;
    // 404: the role was deleted after the list was loaded. A retry wouldn't help, so it gets its own state.
    const isRoleGone = getErrorStatus(roleQuery.error) === 404;
    const isCustomRole = role !== undefined && !role.isOwner && !role.isDefault;
    const screenTitle = role?.name ?? t("OrganizationRolePage.title");

    const screenOptions = <Stack.Screen options={{ title: screenTitle }} />;

    // Not a member anymore, archived, no connection, or the user's role lost manage_roles while this was open.
    if (organizationQuery.isError || isNotAllowed) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission organizationQuery={organizationQuery} />
            </>
        );
    }

    return (
        <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            // A tap on Save while the keyboard is open presses it, instead of only closing the keyboard.
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
            className="flex-1 bg-background"
            contentContainerClassName="pb-10"
        >
            {screenOptions}

            {/* Waiting for the organization (permissions) or the role. */}
            {role === undefined && !roleQuery.isError && <Spinner size="large" className="pt-24" />}

            {isRoleGone && <OrganizationRoleNotFound />}

            {roleQuery.isError && !isRoleGone && (
                <ErrorComponent query={roleQuery} className="pt-24" />
            )}

            {role && (
                <View className="gap-8 px-5 pt-4">
                    {role.isOwner ? (
                        <OrganizationRoleOwnerNotice />
                    ) : (
                        <OrganizationRoleForm organizationId={organizationId} role={role} />
                    )}

                    {isCustomRole && (
                        <OrganizationRoleDeleteButton organizationId={organizationId} role={role} />
                    )}
                </View>
            )}
        </ScrollView>
    );
}
