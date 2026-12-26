// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { SalesComparison } from "@/features/sales/components/sales-comparison/sales-comparison";

// HOOKS
import { useCountUp } from "@/hooks/useCountUp";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { formatMoney } from "@/utils/formatMoney";

// TYPES
import type { SalesPeriod, SalesTotals } from "@/features/sales/types/salesTypes";

type SalesHighlightAmountProps = {
    sales: SalesTotals;
    // The period `sales` is from.
    period: SalesPeriod;
};

// Inside a SalesHighlightCard: what the sales add up to, in very large numbers that count up, compared with the previous
// period under it.
export function SalesHighlightAmount({ sales, period }: SalesHighlightAmountProps) {
    const { i18n } = useTranslation();

    const { currency } = useCurrentOrganization();

    const shownAmount = useCountUp(sales.totalAmount);

    return (
        <View className="gap-2">
            {/* A screen reader gets the final amount, not one it counted past. */}
            <Text
                accessibilityLabel={formatMoney(sales.totalAmount, currency, i18n.language)}
                className="text-5xl font-extrabold tabular-nums tracking-tight"
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.5}
            >
                {formatMoney(shownAmount, currency, i18n.language)}
            </Text>

            <SalesComparison sales={sales} period={period} />
        </View>
    );
}
