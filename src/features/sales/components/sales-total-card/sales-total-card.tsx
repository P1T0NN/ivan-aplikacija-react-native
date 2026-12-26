// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { SalesComparison } from "@/features/sales/components/sales-comparison/sales-comparison";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { getSalesPeriodRange } from "@/features/sales/utils/getSalesPeriodRange";
import { formatIsoDayRange } from "@/utils/formatIsoDayRange";
import { formatMoney } from "@/utils/formatMoney";
import { toIsoDay } from "@/utils/toIsoDay";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type { SalesPeriod, SalesTotals } from "@/features/sales/types/salesTypes";

type SalesTotalCardProps = {
    query: Pick<UseQueryResult<SalesTotals>, "data" | "isError" | "isPlaceholderData">;
    period: SalesPeriod;
    // Something else is picked than what the list opened with, so "Clear" shows.
    canClear: boolean;
    // Back to what the list opened with.
    onClear: () => void;
};

// What the sales of the picked period add up to, compared with the previous period, with its exact dates. Above a list of sales. "Clear" in its corner undoes
// the picked period and other filters in one tap; the sort stays.
export function SalesTotalCard({ query, period, canClear, onClear }: SalesTotalCardProps) {
    const { t, i18n } = useTranslation();
    const theme = THEME[useColorScheme()];

    const { currency } = useCurrentOrganization();

    const { startDay, endDay } = getSalesPeriodRange(period, toIsoDay(new Date()));
    const periodLabel = formatIsoDayRange(startDay, endDay, i18n.language);

    // Not the previous filters' sum (keepPreviousData) next to the new dates.
    const sales = query.isPlaceholderData ? undefined : query.data;
    const isLoading = sales === undefined && !query.isError;
    const totalAmountLabel = sales ? formatMoney(sales.totalAmount, currency, i18n.language) : "–";

    return (
        <View className="gap-1 rounded-2xl border border-border bg-card p-4">
            {/* As high as the button, so nothing moves when it appears. */}
            <View className="min-h-9 flex-row items-center justify-between gap-3">
                <Text variant="muted">{t("SalesFeature.SalesTotalCard.total")}</Text>

                {canClear && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full"
                        accessibilityLabel={t("SalesFeature.SalesTotalCard.clearFilters")}
                        onPress={onClear}
                    >
                        <SymbolView
                            name={{ ios: "xmark", android: "close" }}
                            size={12}
                            tintColor={theme.foreground}
                        />
                        <Text>{t("SalesFeature.SalesTotalCard.clear")}</Text>
                    </Button>
                )}
            </View>

            {/* min-h, not h: with a large phone font the amount is taller. */}
            <View className="min-h-9 justify-center">
                {isLoading ? (
                    <Skeleton className="h-7 w-40" />
                ) : (
                    <Text className="text-2xl font-bold">{totalAmountLabel}</Text>
                )}
            </View>

            <View className="min-h-7 justify-center">
                {isLoading && <Skeleton className="h-5 w-48" />}
                {sales && <SalesComparison sales={sales} period={period} />}
            </View>

            <Text variant="muted">{periodLabel}</Text>
        </View>
    );
}
