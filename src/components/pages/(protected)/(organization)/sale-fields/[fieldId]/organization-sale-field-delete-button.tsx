// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { deleteSaleField } from "@/features/sales/mutations/deleteSaleField";

// TYPES
import type { SaleField } from "@/features/sales/types/salesTypes";

type OrganizationSaleFieldDeleteButtonProps = {
    saleField: SaleField;
};

// "Delete field", after an "Are you sure?". A plain red button without a Danger zone card, like "Delete role".
export function OrganizationSaleFieldDeleteButton({ saleField }: OrganizationSaleFieldDeleteButtonProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const deleteSaleFieldMutation = useAppMutation(deleteSaleField, {
        successMessage: t("OrganizationSaleFieldPage.OrganizationSaleFieldDeleteButton.fieldDeleted", { fieldName: saleField.name }),
        // Back to the list before the refetch, so this page doesn't show "deleted" on the way out.
        onSuccess: () => router.back(),
    });

    const handleDeleteField = (close: () => void) => {
        deleteSaleFieldMutation.mutate({ organizationId, fieldId: saleField.id }, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            label={t("OrganizationSaleFieldPage.OrganizationSaleFieldDeleteButton.deleteField")}
            title={t("OrganizationSaleFieldPage.OrganizationSaleFieldDeleteButton.deleteFieldTitle", { fieldName: saleField.name })}
            description={t("OrganizationSaleFieldPage.OrganizationSaleFieldDeleteButton.deleteFieldDescription")}
            destructive
            mutation={deleteSaleFieldMutation}
            onConfirm={handleDeleteField}
        />
    );
}
