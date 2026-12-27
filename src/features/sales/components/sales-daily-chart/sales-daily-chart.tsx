// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";
import { formatShortDate } from "@/utils/formatShortDate";
import { parseIsoDay } from "@/utils/parseIsoDay";

// TYPES
import type { DailySalesTotal } from "@/features/sales/types/salesTypes";

type SalesDailyChartProps = {
    // Every day of the period, oldest first and today last. Empty while loading.
    dailyTotals: DailySalesTotal[];
};

// Small bars, one per day, for inside a SalesHighlightCard: which days were good. The highest is the best day; a day without
// sales is only a faint dot.
export function SalesDailyChart({ dailyTotals }: SalesDailyChartProps) {
    const { t, i18n } = useTranslation();

    const highestAmount = Math.max(...dailyTotals.map((dailyTotal) => dailyTotal.totalAmount), 1);

    const firstDay = dailyTotals[0]?.day;
    const firstDayLabel = firstDay
        ? formatShortDate(parseIsoDay(firstDay).toISOString(), i18n.language)
        : "";

    return (
        <View className="gap-2">
            {/* Keeps its height while loading, so the card doesn't jump. */}
            <View className="h-20 flex-row items-end gap-1">
                {dailyTotals.map(({ day, totalAmount }) => {
                    const hasSales = totalAmount > 0;
                    // Inline `style`: the height is computed, and NativeWind only knows fixed classes.
                    const barStyle = { height: `${(totalAmount / highestAmount) * 100}%` } as const;

                    return (
                        <View
                            key={day}
                            className={cn("min-h-1 flex-1 rounded-full bg-primary", !hasSales && "opacity-25")}
                            style={barStyle}
                        />
                    );
                })}
            </View>

            <View className="flex-row justify-between">
                <Text className="text-xs text-foreground/70">{firstDayLabel}</Text>
                <Text className="text-xs text-foreground/70">
                    {t("SalesFeature.SalesDailyChart.today")}
                </Text>
            </View>
        </View>
    );
}
