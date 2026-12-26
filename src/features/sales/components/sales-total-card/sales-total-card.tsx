// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { hashKey } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { SalesHighlightAmount } from "@/features/sales/components/sales-highlight-card/sales-highlight-amount";
import { SalesHighlightCard } from "@/features/sales/components/sales-highlight-card/sales-highlight-card";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { getSalesPeriodRange } from "@/features/sales/utils/getSalesPeriodRange";
import { formatIsoDayRange } from "@/utils/formatIsoDayRange";
import { toIsoDay } from "@/utils/toIsoDay";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type {
    MemberSalesFilters,
    OrganizationSalesFilters,
    SalesTotals,
    TeamSalesFilters,
} from "@/features/sales/types/salesTypes";

type SalesFilters = MemberSalesFilters | OrganizationSalesFilters | TeamSalesFilters;

type SalesTotalCardProps = {
    query: Pick<UseQueryResult<SalesTotals & { filters: SalesFilters }>, "data" | "isError" | "isPlaceholderData">;
    // The picked ones. The ones in `query` are still the previous ones while new sales load.
    filters: SalesFilters;
    // Something else is picked than what the list opened with, so "Clear" shows.
    canClear: boolean;
    // Back to what the list opened with.
    onClear: () => void;
};

// What the sales of the picked period add up to, compared with the previous period, with its exact dates. Above a list of
// sales, with the same look as the card that opened it. "Clear" in its corner undoes the picked period and other filters
// in one tap; the sort stays.
export function SalesTotalCard({ query, filters, canClear, onClear }: SalesTotalCardProps) {
    const { t, i18n } = useTranslation();
    const theme = THEME[useColorScheme()];

    const { period } = filters;
    const { startDay, endDay } = getSalesPeriodRange(period, toIsoDay(new Date()));
    const periodLabel = formatIsoDayRange(startDay, endDay, i18n.language);

    // Another sort or page loads the list again, but its sum stays the same, so it stays on screen. Only with other filters
    // it's the previous sum (keepPreviousData), which doesn't belong next to the new dates. Compared by content, like
    // query keys: picking the same period again makes a new object.
    const hasOtherFilters =
        query.isPlaceholderData && query.data !== undefined && hashKey([query.data.filters]) !== hashKey([filters]);
    const sales = hasOtherFilters ? undefined : query.data;
    const isLoading = sales === undefined && !query.isError;
    const hasFailedToLoad = sales === undefined && query.isError;

    const clearButton = canClear && (
        <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            accessibilityLabel={t("SalesFeature.SalesTotalCard.clearFilters")}
            onPress={onClear}
        >
            <SymbolView name={{ ios: "xmark", android: "close" }} size={12} tintColor={theme.foreground} />
            <Text>{t("SalesFeature.SalesTotalCard.clear")}</Text>
        </Button>
    );

    return (
        <SalesHighlightCard
            title={t("SalesFeature.SalesTotalCard.total")}
            subtitle={periodLabel}
            action={clearButton}
        >
            {/* As high as the amount with its comparison, so the list under it doesn't move. */}
            {isLoading && (
                <View className="gap-2">
                    <Skeleton className="h-12 w-56 bg-foreground/10" />
                    <Skeleton className="h-7 w-48 bg-foreground/10" />
                </View>
            )}

            {hasFailedToLoad && <Text className="text-5xl font-extrabold">–</Text>}

            {sales && <SalesHighlightAmount sales={sales} period={period} />}
        </SalesHighlightCard>
    );
}
