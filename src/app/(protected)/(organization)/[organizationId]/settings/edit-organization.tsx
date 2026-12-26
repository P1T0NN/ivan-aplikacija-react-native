// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationEditForm } from "@/components/pages/(protected)/(organization)/settings/edit-organization/organization-edit-form";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// Edit Organization, pushed from "Edit" on the organization's Settings tab (only with edit_organization). For now the
// name; more fields join the form later. Saving goes back to Settings, which shows the new name. Pushed over the
// organization (see app/(protected)/_layout.tsx), so "<" goes back to Settings.
export default function OrganizationSettingsEditOrganizationPage() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    const canEditOrganization =
        hasOrganizationPermission(organization, "edit_organization");

    const screenOptions = (
        <Stack.Screen options={{ title: t("OrganizationSettingsEditOrganizationPage.title") }} />
    );

    // The role lost edit_organization while this was open: Rust would refuse the save (403).
    if (!canEditOrganization) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission />
            </>
        );
    }

    return (
        <KeyboardFormLayout position="top">
            {screenOptions}
            <OrganizationEditForm />
        </KeyboardFormLayout>
    );
}
