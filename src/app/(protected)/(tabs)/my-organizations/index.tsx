// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { MyOrganizationCard } from "@/components/pages/(protected)/(tabs)/my-organizations/index/organization-card/my-organization-card";
import { MyOrganizationsEmpty } from "@/components/pages/(protected)/(tabs)/my-organizations/index/my-organizations-empty";
import { MyOrganizationsHeader } from "@/components/pages/(protected)/(tabs)/my-organizations/index/my-organizations-header";
import { MyOrganizationsLoading } from "@/components/pages/(protected)/(tabs)/my-organizations/index/loading/my-organizations-loading";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchMyOrganizationsQuery } from "@/features/organizations/queries/fetchMyOrganizationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// The Organizations tab: every organization the signed-in user belongs to, one page at a time, with the total and
// page numbers. Loading, error or empty state in place of the cards.
export default function MyOrganizationsPage() {
    const { t } = useTranslation();

    const { page, setPage } = usePagination();

    const myOrganizationsQuery = useQuery({
        queryKey: organizationsQueryKeys.myOrganizationsPage(page),
        queryFn: () => fetchMyOrganizationsQuery(page),
        // Keeps the last page on screen while the next one loads, so the header and page numbers don't jump.
        placeholderData: keepPreviousData,
    });

    const hasOrganizations = (myOrganizationsQuery.data?.totalItems ?? 0) > 0;
    // False while loading, so the card only appears once Rust has said something is waiting.
    const hasPendingInvitation = myOrganizationsQuery.data?.hasPendingInvitation ?? false;
    const hasPendingJoinRequest = myOrganizationsQuery.data?.hasPendingJoinRequest ?? false;

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1">
            {/* No recycleItems: an archived or locked organization's card owns its requests ("Restore", "Pay", "Leave"), and a
            recycled card would carry a running one over to another organization. */}
            <LegendListOffset
                query={myOrganizationsQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("MyOrganizationsPage.organizationOne"),
                    other: t("MyOrganizationsPage.organizationOther"),
                }}
                ListHeaderComponent={
                    <MyOrganizationsHeader
                        hasOrganizations={hasOrganizations}
                        hasPendingInvitation={hasPendingInvitation}
                        hasPendingJoinRequest={hasPendingJoinRequest}
                    />
                }
                LoadingComponent={<MyOrganizationsLoading />}
                EmptyComponent={<MyOrganizationsEmpty query={myOrganizationsQuery} />}
                renderItem={({ item }) => (
                    <MyOrganizationCard
                        organization={item}
                        fetchedAt={myOrganizationsQuery.dataUpdatedAt}
                    />
                )}
                keyExtractor={(organization) => organization.id}
            />
        </View>
    );
}
