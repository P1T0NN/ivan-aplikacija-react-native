// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { OrganizationRolesCreateRoleForm } from "@/components/pages/(protected)/organization-roles-create-role/organization-roles-create-role-form";
import { OrganizationRolesCreateRoleHeader } from "@/components/pages/(protected)/organization-roles-create-role/organization-roles-create-role-header";

// Create a custom role (name and permissions), opened from the "+" on the Roles tab (only with manage_roles).
// Goes back to the roles list once it's created; "<" goes back without creating.
export default function OrganizationRolesCreateRolePage() {
    const { t } = useTranslation();

    return (
        <KeyboardFormLayout>
            <Stack.Screen options={{ title: t("OrganizationRolesCreateRolePage.title") }} />

            <OrganizationRolesCreateRoleHeader />
            <OrganizationRolesCreateRoleForm />
        </KeyboardFormLayout>
    );
}
