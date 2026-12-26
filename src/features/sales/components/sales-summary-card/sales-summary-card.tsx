// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import type { UseQueryResult } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { SalesComparison } from "@/features/sales/components/sales-comparison/sales-comparison";
import { SalesSummaryCardLoading } from "@/features/sales/components/loading/sales-summary-card-loading";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { formatMoney } from "@/utils/formatMoney";

// TYPES
import type { SalesTotals } from "@/features/sales/types/salesTypes";

type SalesSummaryCardProps = {
    // Whose sales and from when, e.g. "Sales · Last 30 days".
    title: string;
    // The first page of those sales, always of the last 30 days: its totals cover all of them.
    query: UseQueryResult<SalesTotals & { totalItems?: number }>;
    // Opens all of them.
    onPress: () => void;
};

// Sales at a glance: what they add up to, compared with the 30 days before, and how many there are. Tapping it opens all of them. On a team's and a member's page.
export function SalesSummaryCard({ title, query, onPress }: SalesSummaryCardProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];
    const { currency } = useCurrentOrganization();

    const sales = query.data;
    const hasFailedToLoad = query.isError && sales === undefined;

    // Instead of the tappable card, not inside it: "Try again" is a button of its own.
    if (hasFailedToLoad) {
        return (
            <SectionCard title={title}>
                <ErrorComponent query={query} />
            </SectionCard>
        );
    }

    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            className="gap-1 rounded-xl border border-border bg-card p-4 shadow-sm shadow-black/5 active:opacity-70"
        >
            <View className="flex-row items-center gap-2">
                <SymbolView
                    name={{ ios: "banknote", android: "payments" }}
                    size={18}
                    tintColor={theme.mutedForeground}
                />

                <Text variant="muted" className="flex-1">
                    {title}
                </Text>

                <SymbolView
                    name={{ ios: "chevron.right", android: "chevron_right" }}
                    size={14}
                    tintColor={theme.mutedForeground}
                />
            </View>

            {query.isPending && <SalesSummaryCardLoading />}

            {sales && (
                <>
                    <Text className="text-3xl font-bold">
                        {formatMoney(sales.totalAmount, currency, i18n.language)}
                    </Text>

                    <SalesComparison sales={sales} period="30d" />

                    <Text variant="muted">
                        {t("SalesFeature.SalesSummaryCard.saleCount", { count: sales.totalItems })}
                    </Text>
                </>
            )}
        </Pressable>
    );
}
