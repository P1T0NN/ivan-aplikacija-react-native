// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { SheetConfirm } from "@/components/ui/custom-components/sheet-confirm/sheet-confirm";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { deleteSale } from "@/features/sales/mutations/deleteSale";

// UTILS
import { formatMoney } from "@/utils/formatMoney";

// TYPES
import type { SaleSheetSale } from "@/features/sales/types/salesTypes";

type SaleSheetDeleteProps = {
    sale: SaleSheetSale;
    // Back to the actions.
    onCancel: () => void;
    // Closes the sheet.
    onClose: () => void;
};

// "Delete sale", after its "Are you sure?". The sheet closes once Rust deleted it and the lists are up to date.
export function SaleSheetDelete({ sale, onCancel, onClose }: SaleSheetDeleteProps) {
    const { t, i18n } = useTranslation();

    const { id: organizationId, currency } = useCurrentOrganization();

    const deleteSaleMutation = useAppMutation(deleteSale, {
        successMessage: t("SalesFeature.SaleSheetDelete.deleted"),
    });

    const handleConfirm = () => {
        deleteSaleMutation.mutate({ organizationId, saleId: sale.id }, { onSuccess: onClose });
    };

    return (
        <SheetConfirm
            title={t("SalesFeature.SaleSheetDelete.title", {
                amount: formatMoney(sale.amount, currency, i18n.language),
            })}
            description={t("SalesFeature.SaleSheetDelete.description")}
            label={t("SalesFeature.SaleSheetDelete.confirm")}
            destructive
            isPending={deleteSaleMutation.isPending}
            errorMessage={deleteSaleMutation.errorMessage}
            onCancel={onCancel}
            onConfirm={handleConfirm}
        />
    );
}
