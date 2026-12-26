// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { FormHeader } from "@/components/ui/custom-components/form-header/form-header";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { OrganizationSaleFieldsCreateSaleFieldForm } from "@/components/pages/(protected)/(organization)/sale-fields/create-sale-field/organization-sale-fields-create-sale-field-form";

// Add a custom field to "Record a sale", opened from the "+" on the sale fields page and from its empty state (only with
// edit_organization). Goes back to the list once it's created; "<" goes back without creating.
export default function OrganizationSaleFieldsCreateSaleFieldPage() {
    const { t } = useTranslation();

    return (
        <KeyboardFormLayout>
            <Stack.Screen options={{ title: t("OrganizationSaleFieldsCreateSaleFieldPage.title") }} />

            <FormHeader
                icon={{ ios: "list.bullet.rectangle", android: "list_alt" }}
                title={t("OrganizationSaleFieldsCreateSaleFieldPage.heading")}
                description={t("OrganizationSaleFieldsCreateSaleFieldPage.description")}
            />

            <OrganizationSaleFieldsCreateSaleFieldForm />
        </KeyboardFormLayout>
    );
}
