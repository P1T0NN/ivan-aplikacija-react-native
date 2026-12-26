// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { FormHeader } from "@/components/ui/custom-components/form-header/form-header";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { OrganizationRolesCreateRoleForm } from "@/components/pages/(protected)/(organization)/roles/create-role/organization-roles-create-role-form";

// Create a custom role (name and permissions), opened from the "+" on the roles page (only with manage_roles).
// Goes back to the roles list once it's created; "<" goes back without creating.
export default function OrganizationRolesCreateRolePage() {
    const { t } = useTranslation();

    return (
        <KeyboardFormLayout>
            <Stack.Screen options={{ title: t("OrganizationRolesCreateRolePage.title") }} />

            <FormHeader
                icon={{ ios: "shield", android: "shield" }}
                title={t("OrganizationRolesCreateRolePage.heading")}
                description={t("OrganizationRolesCreateRolePage.description")}
            />

            <OrganizationRolesCreateRoleForm />
        </KeyboardFormLayout>
    );
}
