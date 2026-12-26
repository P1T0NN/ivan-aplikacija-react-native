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
import { updateSaleField } from "@/features/sales/mutations/updateSaleField";

// TYPES
import type { SaleField, SaleFieldFormValues } from "@/features/sales/types/salesTypes";

type OrganizationSaleFieldFormProps = {
    saleField: SaleField;
};

// Change the field, then Save (disabled until something changed). On success it goes back to the list.
export function OrganizationSaleFieldForm({ saleField }: OrganizationSaleFieldFormProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const form = useFormChanges<SaleFieldFormValues>({
        name: saleField.name,
        type: saleField.type,
        isOptional: saleField.isOptional,
    });

    const updateSaleFieldMutation = useAppMutation(updateSaleField, {
        successMessage: t("OrganizationSaleFieldPage.OrganizationSaleFieldForm.fieldSaved"),
        onSuccess: () => router.back(),
    });

    // Shared by the Save at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = !form.isDirty || updateSaleFieldMutation.isPending;

    const handleSaveField = () => {
        updateSaleFieldMutation.mutate({ organizationId, fieldId: saleField.id, ...form.changes });
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="save" disabled={isSubmitDisabled} onPress={handleSaveField} />

            <SaleFieldFormFields
                values={form.values}
                onValueChange={form.setValue}
                nameError={updateSaleFieldMutation.fieldErrors.name}
                disabled={updateSaleFieldMutation.isPending}
            />

            <Text variant="muted">{t("OrganizationSaleFieldPage.OrganizationSaleFieldForm.oldSalesHint")}</Text>

            <View className="gap-4">
                <Button size="lg" disabled={isSubmitDisabled} onPress={handleSaveField}>
                    {updateSaleFieldMutation.isPending && <Spinner />}
                    <Text>{t("OrganizationSaleFieldPage.OrganizationSaleFieldForm.save")}</Text>
                </Button>

                {/* Why it failed (name taken, field deleted meanwhile), under the button. */}
                <ErrorMessage message={updateSaleFieldMutation.errorMessage} className="text-center" />
            </View>
        </View>
    );
}
