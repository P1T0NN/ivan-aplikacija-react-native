// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { Stack, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationEditForm } from "@/components/pages/(protected)/organization-settings-edit-organization/organization-edit-form";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// Edit Organization, pushed from "Edit" on the organization's Settings tab (only with edit_organization). For now the
// name; more fields join the form later. Saving goes back to Settings, which shows the new name. Pushed over the
// organization (see app/(protected)/_layout.tsx), so "<" goes back to Settings. Opened by its URL, so the id comes as
// a route param. The organization query is already cached by the organization's layout, so no extra request.
export default function OrganizationSettingsEditOrganizationPage() {
    const { t } = useTranslation();

    const { organizationId } = useLocalSearchParams<{ organizationId: string }>();

    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });
    const organization = organizationQuery.data;

    const canEditOrganization =
        organization !== undefined && hasOrganizationPermission(organization, "edit_organization");
    // The role lost edit_organization while this was open: Rust would refuse the save (403).
    const isNotAllowed = organization !== undefined && !canEditOrganization;

    const screenOptions = (
        <Stack.Screen options={{ title: t("OrganizationSettingsEditOrganizationPage.title") }} />
    );

    if (organizationQuery.isError || isNotAllowed) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission organizationQuery={organizationQuery} />
            </>
        );
    }

    if (organization === undefined) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                {screenOptions}
                <Spinner size="large" />
            </View>
        );
    }

    return (
        <KeyboardFormLayout position="top">
            {screenOptions}
            <OrganizationEditForm organization={organization} />
        </KeyboardFormLayout>
    );
}
