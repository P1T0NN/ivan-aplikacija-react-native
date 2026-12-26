// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { SalesPeriodButtons } from "@/features/sales/components/sales-period-buttons/sales-period-buttons";
import { SalesTeamFilter } from "@/features/sales/components/sales-team-filter/sales-team-filter";
import { SalesTotalCard } from "@/features/sales/components/sales-total-card/sales-total-card";

// DATA
import { DEFAULT_MEMBER_SALES_FILTERS } from "@/features/sales/data/salesOptionsData";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type {
    MemberSalesFilters,
    MemberSalesPageResult,
    SalesPeriod,
} from "@/features/sales/types/salesTypes";

type OrganizationMemberSalesHeaderProps = {
    query: Pick<UseQueryResult<MemberSalesPageResult>, "data" | "isError" | "isPlaceholderData">;
    filters: MemberSalesFilters;
    onFiltersChange: (filters: MemberSalesFilters) => void;
};

// Above a member's sales: the period buttons, what the sales of that period add up to, with its exact dates, and the
// team filter. LegendListOffset's summary row ("12 sales", with the sort button) follows.
export function OrganizationMemberSalesHeader({
    query,
    filters,
    onFiltersChange,
}: OrganizationMemberSalesHeaderProps) {
    const canClear =
        filters.period !== DEFAULT_MEMBER_SALES_FILTERS.period || filters.teamId !== null;

    const handleClear = () => {
        onFiltersChange(DEFAULT_MEMBER_SALES_FILTERS);
    };

    const handlePeriodChange = (period: SalesPeriod) => {
        onFiltersChange({ ...filters, period });
    };

    const handleTeamChange = (teamId: string | null) => {
        onFiltersChange({ ...filters, teamId });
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

            <SalesTeamFilter
                teams={query.data?.teams}
                teamId={filters.teamId}
                onTeamChange={handleTeamChange}
            />
        </View>
    );
}
