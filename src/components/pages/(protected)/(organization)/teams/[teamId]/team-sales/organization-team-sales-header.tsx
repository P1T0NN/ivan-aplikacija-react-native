// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { SalesPeriodButtons } from "@/features/sales/components/sales-period-buttons/sales-period-buttons";
import { SalesTotalCard } from "@/features/sales/components/sales-total-card/sales-total-card";

// DATA
import { DEFAULT_TEAM_SALES_FILTERS } from "@/features/sales/data/salesOptionsData";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type { SalesPeriod, TeamSalesFilters, TeamSalesPageResult } from "@/features/sales/types/salesTypes";

type OrganizationTeamSalesHeaderProps = {
    query: Pick<UseQueryResult<TeamSalesPageResult>, "data" | "isError" | "isPlaceholderData">;
    filters: TeamSalesFilters;
    onFiltersChange: (filters: TeamSalesFilters) => void;
};

// Above a team's sales: the period buttons, and what the sales of that period add up to, with its exact dates.
// LegendListOffset's summary row ("12 sales", with the sort button) follows.
export function OrganizationTeamSalesHeader({
    query,
    filters,
    onFiltersChange,
}: OrganizationTeamSalesHeaderProps) {
    const canClear = filters.period !== DEFAULT_TEAM_SALES_FILTERS.period;

    const handleClear = () => {
        onFiltersChange(DEFAULT_TEAM_SALES_FILTERS);
    };

    const handlePeriodChange = (period: SalesPeriod) => {
        onFiltersChange({ ...filters, period });
    };

    return (
        <View className="gap-4 px-5 pb-1 pt-4">
            <SalesPeriodButtons period={filters.period} onPeriodChange={handlePeriodChange} />

            <SalesTotalCard
                query={query}
                period={filters.period}
                canClear={canClear}
                onClear={handleClear}
            />
        </View>
    );
}
