// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// UTILS
import { isOnlyToday } from "@/features/sales/utils/getPreviousSalesPeriod";
import { getSalesChangePercent } from "@/features/sales/utils/getSalesChangePercent";
import { getSalesPeriodRange } from "@/features/sales/utils/getSalesPeriodRange";
import { cn } from "@/utils/cn";
import { getIsoDayCount } from "@/utils/getIsoDayCount";
import { toIsoDay } from "@/utils/toIsoDay";

// TYPES
import type { SalesPeriod, SalesTotals } from "@/features/sales/types/salesTypes";

type SalesComparisonProps = {
    sales: SalesTotals;
    // The period `sales` is from, to say what it's compared with.
    period: SalesPeriod;
};

// How the sum of a period compares with the previous one: "+12%" in green, "-12%" in red, and what it's compared with. "No
// previous data" when nothing was sold then. Under every sum of sales: the lists, the cards that open them, and Home.
export function SalesComparison({ sales, period }: SalesComparisonProps) {
    const { t, i18n } = useTranslation();

    const { totalAmount, previousTotalAmount } = sales;

    if (!previousTotalAmount) {
        return (
            <Text className="text-sm text-foreground/70">
                {t("SalesFeature.SalesComparison.noPreviousData")}
            </Text>
        );
    }

    const changePercent = getSalesChangePercent(totalAmount, previousTotalAmount);
    const isUp = changePercent > 0;
    const isDown = changePercent < 0;

    let sign = "";
    if (isUp) sign = "+";
    else if (isDown) sign = "-";

    const percentLabel = new Intl.NumberFormat(i18n.language).format(Math.abs(changePercent));

    const now = new Date();
    const dayRange = getSalesPeriodRange(period, toIsoDay(now));
    const comparedWithLabel = isOnlyToday(dayRange, now)
        ? t("SalesFeature.SalesComparison.vsYesterday")
        : t("SalesFeature.SalesComparison.vsPreviousDays", {
              count: getIsoDayCount(dayRange.startDay, dayRange.endDay),
          });

    return (
        <View className="flex-row flex-wrap items-center gap-2">
            {/* On the app's background, so green and red stay readable on Home's colored card too. */}
            <View className="rounded-full border border-border bg-background px-2 py-0.5">
                <Text
                    className={cn(
                        "text-sm font-semibold",
                        isUp && "text-green-700 dark:text-green-400",
                        isDown && "text-destructive",
                    )}
                >
                    {`${sign}${percentLabel}%`}
                </Text>
            </View>

            <Text className="text-sm text-foreground/70">{comparedWithLabel}</Text>
        </View>
    );
}
