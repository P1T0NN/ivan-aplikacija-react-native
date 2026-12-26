// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";
import { SaleSheetDelete } from "@/features/sales/components/sale-sheet/sale-sheet-delete";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { canOpenSaleSeller } from "@/features/sales/utils/canOpenSaleSeller";
import { formatDateTime } from "@/utils/formatDateTime";
import { formatMoney } from "@/utils/formatMoney";

// TYPES
import type { SaleSheetSale } from "@/features/sales/types/salesTypes";

type SaleSheetActionsProps = {
    sale: SaleSheetSale;
    onClose: () => void;
};

// Inside a sale's sheet: which sale it is, "View member" (the seller's page) and "Delete sale", each only if the user may.
// Deleting asks "Are you sure?" in the same sheet.
export function SaleSheetActions({ sale, onClose }: SaleSheetActionsProps) {
    const { t, i18n } = useTranslation();

    const organization = useCurrentOrganization();
    const { data: session } = authClient.useSession();

    const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

    const { sellerId, sellerName } = sale;
    const isOwnSale = session !== null && sellerId === session.user.id;
    const canOpenSeller = canOpenSaleSeller(organization, sellerId);

    const amountLabel = formatMoney(sale.amount, organization.currency, i18n.language);
    const dateLabel = formatDateTime(sale.createdAt, i18n.language);

    const handleViewSeller = () => {
        if (!sellerId) return;

        onClose();
        router.push({
            pathname: "/[organizationId]/members/[userId]",
            params: { organizationId: organization.id, userId: sellerId },
        });
    };

    const handleDelete = () => {
        setIsConfirmingDelete(true);
    };

    const handleCancelDelete = () => {
        setIsConfirmingDelete(false);
    };

    if (isConfirmingDelete) {
        return <SaleSheetDelete sale={sale} onCancel={handleCancelDelete} onClose={onClose} />;
    }

    return (
        <View className="gap-5">
            <View className="gap-0.5">
                <Text className="text-2xl font-bold">{amountLabel}</Text>

                {sellerName && (
                    <View className="flex-row items-center gap-2">
                        <Text className="shrink font-medium" numberOfLines={1}>
                            {sellerName}
                        </Text>

                        {isOwnSale && <OrganizationYouIndicator />}
                    </View>
                )}

                <Text variant="muted">{dateLabel}</Text>
            </View>

            <SectionCard>
                {canOpenSeller && (
                    <ListRow
                        label={t("SalesFeature.SaleSheetActions.viewMember")}
                        icon={{ ios: "person", android: "person" }}
                        accessory="chevron"
                        onPress={handleViewSeller}
                    />
                )}

                {sale.canDelete && (
                    <ListRow
                        label={t("SalesFeature.SaleSheetActions.deleteSale")}
                        icon={{ ios: "trash", android: "delete" }}
                        destructive
                        hasSeparator={canOpenSeller}
                        onPress={handleDelete}
                    />
                )}
            </SectionCard>
        </View>
    );
}
