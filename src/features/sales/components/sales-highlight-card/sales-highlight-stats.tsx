// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { formatMoney } from "@/utils/formatMoney";

// TYPES
import type { SalesTotals } from "@/features/sales/types/salesTypes";

type SalesHighlightStatsProps = {
    sales: SalesTotals & { totalItems?: number };
};

// Inside a SalesHighlightCard that opens the sales: how many there are, and what one is worth on average.
export function SalesHighlightStats({ sales }: SalesHighlightStatsProps) {
    const { t, i18n } = useTranslation();

    const { currency } = useCurrentOrganization();

    const { totalAmount, totalItems: saleCount = 0 } = sales;

    if (saleCount === 0) {
        return (
            <Text className="text-sm text-foreground/70">{t("SalesFeature.SalesHighlightStats.noSales")}</Text>
        );
    }

    const averageAmount = Math.round(totalAmount / saleCount);

    return (
        <View className="flex-row gap-8">
            <View>
                <Text className="text-xl font-bold">{saleCount}</Text>
                <Text className="text-sm text-foreground/70">
                    {t("SalesFeature.SalesHighlightStats.sales", { count: saleCount })}
                </Text>
            </View>

            <View className="flex-1">
                <Text className="text-xl font-bold" numberOfLines={1}>
                    {formatMoney(averageAmount, currency, i18n.language)}
                </Text>
                <Text className="text-sm text-foreground/70">{t("SalesFeature.SalesHighlightStats.average")}</Text>
            </View>
        </View>
    );
}
