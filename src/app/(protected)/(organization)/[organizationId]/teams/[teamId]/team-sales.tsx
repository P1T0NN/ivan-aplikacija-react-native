// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { Stack, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { OrganizationTeamSalesHeader } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-sales/organization-team-sales-header";
import { SaleSheet } from "@/features/sales/components/sale-sheet/sale-sheet";
import { SalesEmpty } from "@/features/sales/components/sales-empty/sales-empty";
import { SalesLoading } from "@/features/sales/components/loading/sales-loading";
import { SellerSaleCard } from "@/features/sales/components/seller-sale-card/seller-sale-card";
import { SalesSortButton } from "@/features/sales/components/sales-sort-button/sales-sort-button";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchSalesForTeamQuery } from "@/features/sales/queries/fetchSalesForTeamQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// DATA
import { DEFAULT_SALES_SORT, DEFAULT_TEAM_SALES_FILTERS } from "@/features/sales/data/salesOptionsData";

// TYPES
import type { TeamSale } from "@/features/sales/types/salesTypes";

// The sales recorded for one team, one page at a time, with their sum, a period (the last 30 days at first) and a sort,
// like a member's sales. Opened from the sales card on the team's page, which already loaded the first page. Rust decides who
// may see them: the team's lead, and roles with view_member_sales. Opened by its URL, so both ids come as route params.
export default function OrganizationTeamSalesPage() {
    const { t } = useTranslation();

    const { organizationId, teamId } = useLocalSearchParams<{
        organizationId: string;
        teamId: string;
    }>();

    // The sale whose sheet is open; null while it's closed.
    const [openedSale, setOpenedSale] = useState<TeamSale | null>(null);

    const { page, setPage, filters, setFilters, sort, setSort, queryInput } = usePagination({
        filters: DEFAULT_TEAM_SALES_FILTERS,
        sort: DEFAULT_SALES_SORT,
    });

    const teamSalesQuery = useQuery({
        queryKey: salesQueryKeys.teamSalesPage(organizationId, teamId, queryInput),
        queryFn: () => fetchSalesForTeamQuery(organizationId, teamId, queryInput),
        placeholderData: keepPreviousData,
    });

    // Comes with the sales, which the card on the team's page already loaded, so the title shows right away.
    const teamName = teamSalesQuery.data?.teamName;
    const titleLabel = teamName
        ? t("OrganizationTeamSalesPage.title", { teamName })
        : t("OrganizationTeamSalesPage.titleWithoutName");

    const handleCloseSheet = () => {
        setOpenedSale(null);
    };

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen options={{ title: titleLabel }} />

            <LegendListOffset
                query={teamSalesQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("OrganizationTeamSalesPage.saleOne"),
                    other: t("OrganizationTeamSalesPage.saleOther"),
                }}
                ListHeaderComponent={
                    <OrganizationTeamSalesHeader
                        query={teamSalesQuery}
                        filters={filters}
                        onFiltersChange={setFilters}
                    />
                }
                summaryAction={<SalesSortButton sort={sort} onSortChange={setSort} />}
                LoadingComponent={<SalesLoading />}
                EmptyComponent={<SalesEmpty query={teamSalesQuery} />}
                renderItem={({ item }) => <SellerSaleCard sale={item} onOpen={setOpenedSale} />}
                keyExtractor={(sale) => sale.id}
                recycleItems
            />

            <SaleSheet sale={openedSale} onClose={handleCloseSheet} />
        </View>
    );
}
