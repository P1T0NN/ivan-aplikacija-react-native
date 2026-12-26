// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { OrganizationSalesHeader } from "@/components/pages/(protected)/(organization)/sales/organization-sales-header";
import { SaleSheet } from "@/features/sales/components/sale-sheet/sale-sheet";
import { SalesEmpty } from "@/features/sales/components/sales-empty/sales-empty";
import { SalesLoading } from "@/features/sales/components/loading/sales-loading";
import { SalesSortButton } from "@/features/sales/components/sales-sort-button/sales-sort-button";
import { SellerSaleCard } from "@/features/sales/components/seller-sale-card/seller-sale-card";

// DATA
import {
    DEFAULT_ORGANIZATION_SALES_FILTERS,
    DEFAULT_SALES_SORT,
} from "@/features/sales/data/salesOptionsData";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchSalesForOrganizationQuery } from "@/features/sales/queries/fetchSalesForOrganizationQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// TYPES
import type { OrganizationSale } from "@/features/sales/types/salesTypes";

// Everyone's sales in the organization, one page at a time, with their sum, a period (the last 30 days at first), a team
// filter and a sort, like a member's and a team's sales. Opened from the sales card on the organization's Home, which
// already loaded the first page. Rust decides who may see them: roles with view_member_sales.
export default function OrganizationSalesPage() {
    const { t } = useTranslation();

    const { id: organizationId, name: organizationName } = useCurrentOrganization();

    // The sale whose sheet is open; null while it's closed.
    const [openedSale, setOpenedSale] = useState<OrganizationSale | null>(null);

    const { page, setPage, filters, setFilters, sort, setSort, queryInput } = usePagination({
        filters: DEFAULT_ORGANIZATION_SALES_FILTERS,
        sort: DEFAULT_SALES_SORT,
    });

    const hasTeamFilter = filters.teamId !== null;

    const organizationSalesQuery = useQuery({
        queryKey: salesQueryKeys.organizationSalesPage(organizationId, queryInput),
        queryFn: () => fetchSalesForOrganizationQuery(organizationId, queryInput),
        placeholderData: keepPreviousData,
    });

    const handleCloseSheet = () => {
        setOpenedSale(null);
    };

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen options={{ title: t("OrganizationSalesPage.title", { organizationName }) }} />

            <LegendListOffset
                query={organizationSalesQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("OrganizationSalesPage.saleOne"),
                    other: t("OrganizationSalesPage.saleOther"),
                }}
                ListHeaderComponent={
                    <OrganizationSalesHeader
                        query={organizationSalesQuery}
                        filters={filters}
                        onFiltersChange={setFilters}
                    />
                }
                summaryAction={<SalesSortButton sort={sort} onSortChange={setSort} />}
                LoadingComponent={<SalesLoading />}
                EmptyComponent={<SalesEmpty query={organizationSalesQuery} hasTeamFilter={hasTeamFilter} />}
                renderItem={({ item }) => <SellerSaleCard sale={item} onOpen={setOpenedSale} />}
                keyExtractor={(sale) => sale.id}
                recycleItems
            />

            <SaleSheet sale={openedSale} onClose={handleCloseSheet} />
        </View>
    );
}
