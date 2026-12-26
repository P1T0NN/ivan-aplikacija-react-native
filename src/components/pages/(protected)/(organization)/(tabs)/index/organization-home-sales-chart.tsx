// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchDailySalesTotalsQuery } from "@/features/sales/queries/fetchDailySalesTotalsQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// UTILS
import { cn } from "@/utils/cn";
import { formatShortDate } from "@/utils/formatShortDate";
import { getIdentityColors } from "@/utils/getIdentityColors";
import { parseIsoDay } from "@/utils/parseIsoDay";

type OrganizationHomeSalesChartProps = {
    // Only this member's sales. Left out: everyone's.
    userId?: string;
};

// Small bars in the big card on the organization's Home, one per day of the last 30, today last: which days were good. The
// highest is the best day; a day without sales is only a faint dot.
export function OrganizationHomeSalesChart({ userId }: OrganizationHomeSalesChartProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];
    const { id: organizationId } = useCurrentOrganization();

    // The same period as the card's total.
    const dailyTotalsInput = { period: "30d", userId } as const;

    const dailyTotalsQuery = useQuery({
        queryKey: salesQueryKeys.dailySalesTotals(organizationId, dailyTotalsInput),
        queryFn: () => fetchDailySalesTotalsQuery(organizationId, dailyTotalsInput),
    });
    const dailyTotals = dailyTotalsQuery.data ?? [];

    const hasFailedToLoad = dailyTotalsQuery.isError && dailyTotalsQuery.data === undefined;

    const highestAmount = Math.max(...dailyTotals.map((dailyTotal) => dailyTotal.totalAmount), 1);
    const barColor = getIdentityColors(organizationId, theme).strong;

    const firstDay = dailyTotals[0]?.day;
    const firstDayLabel = firstDay
        ? formatShortDate(parseIsoDay(firstDay).toISOString(), i18n.language)
        : "";

    // SYSTEM DESIGN: no ErrorComponent, unlike other failed queries. The chart is an extra inside a tappable card that
    // already shows the total, and a "Try again" button can't be inside it. It loads again with the rest of Home.
    if (hasFailedToLoad) return null;

    return (
        <View className="gap-2">
            {/* Keeps its height while loading, so the card doesn't jump. */}
            <View className="h-20 flex-row items-end gap-1">
                {dailyTotals.map(({ day, totalAmount }) => {
                    const hasSales = totalAmount > 0;
                    // Inline `style`: the height and the color are computed, and NativeWind only knows fixed classes.
                    const barStyle = {
                        height: `${(totalAmount / highestAmount) * 100}%`,
                        backgroundColor: barColor,
                    } as const;

                    return (
                        <View
                            key={day}
                            className={cn("min-h-1 flex-1 rounded-full", !hasSales && "opacity-25")}
                            style={barStyle}
                        />
                    );
                })}
            </View>

            <View className="flex-row justify-between">
                <Text className="text-xs text-foreground/70">{firstDayLabel}</Text>
                <Text className="text-xs text-foreground/70">
                    {t("OrganizationPage.OrganizationHomeSalesChart.today")}
                </Text>
            </View>
        </View>
    );
}
