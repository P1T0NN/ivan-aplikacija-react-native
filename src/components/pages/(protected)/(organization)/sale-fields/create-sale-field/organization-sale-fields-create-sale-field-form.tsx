// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";
import { SaleFieldFormFields } from "@/features/sales/components/sale-field-form-fields/sale-field-form-fields";

// HOOKS
import { useFormChanges } from "@/hooks/useFormChanges";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { createSaleField } from "@/features/sales/mutations/createSaleField";

// TYPES
import type { SaleFieldFormValues } from "@/features/sales/types/salesTypes";

const NEW_SALE_FIELD: SaleFieldFormValues = { name: "", type: "any", isOptional: true };

// The new field's form, "Add field" and why it failed. On success it goes back to the list, where the field is last.
export function OrganizationSaleFieldsCreateSaleFieldForm() {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const form = useFormChanges(NEW_SALE_FIELD);

    const createSaleFieldMutation = useAppMutation(createSaleField, {
        successMessage: t("OrganizationSaleFieldsCreateSaleFieldPage.OrganizationSaleFieldsCreateSaleFieldForm.fieldAdded"),
        onSuccess: () => router.back(),
    });

    // Shared by the button at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = createSaleFieldMutation.isPending;

    const handleCreateSaleField = () => {
        createSaleFieldMutation.mutate({ organizationId, ...form.values });
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="create" disabled={isSubmitDisabled} onPress={handleCreateSaleField} />

            <SaleFieldFormFields
                values={form.values}
                onValueChange={form.setValue}
                nameError={createSaleFieldMutation.fieldErrors.name}
                autoFocusName
                disabled={createSaleFieldMutation.isPending}
            />

            <View className="gap-4">
                <Button size="lg" disabled={isSubmitDisabled} onPress={handleCreateSaleField}>
                    {createSaleFieldMutation.isPending && <Spinner />}
                    <Text>{t("OrganizationSaleFieldsCreateSaleFieldPage.OrganizationSaleFieldsCreateSaleFieldForm.addField")}</Text>
                </Button>

                {/* Why it failed (name taken, 10 already), under the button. */}
                <ErrorMessage message={createSaleFieldMutation.errorMessage} className="text-center" />
            </View>
        </View>
    );
}
