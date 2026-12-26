// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { Stack, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { OrganizationMemberSaleCard } from "@/components/pages/(protected)/(organization)/members/[userId]/sales/organization-member-sale-card";
import { OrganizationMemberSalesHeader } from "@/components/pages/(protected)/(organization)/members/[userId]/sales/organization-member-sales-header";
import { SalesSortButton } from "@/features/sales/components/sales-sort-button/sales-sort-button";
import { SaleSheet } from "@/features/sales/components/sale-sheet/sale-sheet";
import { SalesEmpty } from "@/features/sales/components/sales-empty/sales-empty";
import { SalesLoading } from "@/features/sales/components/loading/sales-loading";

// DATA
import {
    DEFAULT_MEMBER_SALES_FILTERS,
    DEFAULT_SALES_SORT,
} from "@/features/sales/data/salesOptionsData";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchSalesForMemberQuery } from "@/features/sales/queries/fetchSalesForMemberQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// TYPES
import type { MemberSale } from "@/features/sales/types/salesTypes";

// The sales one member recorded in this organization, one page at a time, with their sum, a period (the last
// 30 days at first), a team filter and a sort. Rust does all of it; the app only sends what's picked. Opened from the "Ana Sales" card
// on the member's page; "<" goes back there. Rust decides who may see them: the member themselves, and roles with
// view_member_sales. Opened by its URL, so both ids come as route params.
export default function OrganizationMemberSalesPage() {
    const { t } = useTranslation();

    const { organizationId, userId } = useLocalSearchParams<{
        organizationId: string;
        userId: string;
    }>();

    const { data: session } = authClient.useSession();
    const isCurrentUser = userId === session?.user.id;

    // The sale whose sheet is open; null while it's closed.
    const [openedSale, setOpenedSale] = useState<MemberSale | null>(null);

    const { page, setPage, filters, setFilters, sort, setSort, queryInput } = usePagination({
        filters: DEFAULT_MEMBER_SALES_FILTERS,
        sort: DEFAULT_SALES_SORT,
    });

    const hasTeamFilter = filters.teamId !== null;

    const memberSalesQuery = useQuery({
        queryKey: salesQueryKeys.memberSalesPage(organizationId, userId, queryInput),
        queryFn: () => fetchSalesForMemberQuery(organizationId, userId, queryInput),
        placeholderData: keepPreviousData,
    });

    // Comes with the sales, so the title is only "Sales" until the first page is there. The user's own say "Your sales".
    const memberName = memberSalesQuery.data?.memberName;
    let titleLabel = t("OrganizationMemberSalesPage.titleWithoutName");

    if (isCurrentUser) titleLabel = t("OrganizationMemberSalesPage.yourTitle");
    else if (memberName) titleLabel = t("OrganizationMemberSalesPage.title", { memberName });

    const handleCloseSheet = () => {
        setOpenedSale(null);
    };

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen options={{ title: titleLabel }} />

            <LegendListOffset
                query={memberSalesQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("OrganizationMemberSalesPage.saleOne"),
                    other: t("OrganizationMemberSalesPage.saleOther"),
                }}
                ListHeaderComponent={
                    <OrganizationMemberSalesHeader
                        query={memberSalesQuery}
                        filters={filters}
                        onFiltersChange={setFilters}
                    />
                }
                summaryAction={<SalesSortButton sort={sort} onSortChange={setSort} />}
                LoadingComponent={<SalesLoading />}
                EmptyComponent={<SalesEmpty query={memberSalesQuery} hasTeamFilter={hasTeamFilter} />}
                renderItem={({ item }) => <OrganizationMemberSaleCard sale={item} onOpen={setOpenedSale} />}
                keyExtractor={(sale) => sale.id}
                recycleItems
            />

            <SaleSheet sale={openedSale} onClose={handleCloseSheet} />
        </View>
    );
}
