// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";
import { OrganizationSaleFieldCard } from "@/components/pages/(protected)/(organization)/sale-fields/index/organization-sale-field-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// MUTATIONS
import { reorderSaleFields } from "@/features/sales/mutations/reorderSaleFields";

// UTILS
import { getOrderedSaleFields } from "@/features/sales/utils/getOrderedSaleFields";
import { moveItem } from "@/utils/moveItem";

// TYPES
import type { SaleField } from "@/features/sales/types/salesTypes";

type OrganizationSaleFieldsListProps = {
    // As saved, never empty.
    saleFields: SaleField[];
};

// The fields, with arrows to move them. Moving only changes the order here, so several moves are one request: "Save order"
// and "Cancel" show once it's different from the saved one.
export function OrganizationSaleFieldsList({ saleFields }: OrganizationSaleFieldsListProps) {
    const { t } = useTranslation();

    const queryClient = useQueryClient();
    const { id: organizationId } = useCurrentOrganization();

    // Every field's id in the new order; null while nothing was moved.
    const [movedFieldIds, setMovedFieldIds] = useState<string[] | null>(null);

    const reorderSaleFieldsMutation = useAppMutation(reorderSaleFields, {
        successMessage: t("OrganizationSaleFieldsPage.OrganizationSaleFieldsList.orderSaved"),
    });

    const orderedFields = getOrderedSaleFields(saleFields, movedFieldIds);
    const hasNewOrder = orderedFields.some((saleField, index) => saleField.id !== saleFields[index].id);

    const handleMove = (fromIndex: number, toIndex: number) => {
        const orderedFieldIds = orderedFields.map((saleField) => saleField.id);

        setMovedFieldIds(moveItem(orderedFieldIds, fromIndex, toIndex));
    };

    const handleCancel = () => {
        setMovedFieldIds(null);
        reorderSaleFieldsMutation.reset();
    };

    // Someone else may have added or deleted a field: load them again.
    const handleOrderRefused = () => {
        void queryClient.invalidateQueries({ queryKey: salesQueryKeys.saleFields(organizationId) });
    };

    const handleSaveOrder = () => {
        const fieldIds = orderedFields.map((saleField) => saleField.id);

        reorderSaleFieldsMutation.mutate(
            { organizationId, fieldIds },
            { onSuccess: () => setMovedFieldIds(null), onError: handleOrderRefused },
        );
    };

    return (
        <View className="gap-4">
            <View className="gap-3">
                {orderedFields.map((saleField, index) => (
                    <OrganizationSaleFieldCard
                        key={saleField.id}
                        saleField={saleField}
                        index={index}
                        lastIndex={orderedFields.length - 1}
                        onMove={handleMove}
                        disabled={reorderSaleFieldsMutation.isPending}
                    />
                ))}
            </View>

            {hasNewOrder && (
                <View className="flex-row gap-3">
                    <Button
                        variant="outline"
                        size="lg"
                        className="flex-1"
                        disabled={reorderSaleFieldsMutation.isPending}
                        onPress={handleCancel}
                    >
                        <Text>{t("OrganizationSaleFieldsPage.OrganizationSaleFieldsList.cancel")}</Text>
                    </Button>
                    <Button
                        size="lg"
                        className="flex-1"
                        disabled={reorderSaleFieldsMutation.isPending}
                        onPress={handleSaveOrder}
                    >
                        {reorderSaleFieldsMutation.isPending && <Spinner />}
                        <Text>{t("OrganizationSaleFieldsPage.OrganizationSaleFieldsList.saveOrder")}</Text>
                    </Button>
                </View>
            )}

            <ErrorMessage message={reorderSaleFieldsMutation.errorMessage} className="text-center" />
        </View>
    );
}
