// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { MyOrganizationCard } from "@/components/pages/(protected)/my-organizations/my-organizations-card/my-organization-card";
import { MyOrganizationsEmpty } from "@/components/pages/(protected)/my-organizations/my-organizations-empty";
import { MyOrganizationsHeader } from "@/components/pages/(protected)/my-organizations/my-organizations-header";
import { MyOrganizationsLoading } from "@/components/pages/(protected)/my-organizations/loading/my-organizations-loading";

// QUERIES
import { fetchMyOrganizationsQuery } from "@/features/organizations/queries/fetchMyOrganizationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// The Organizations tab: every organization the signed-in user belongs to, one page at a time, with the total and
// page numbers. Loading, error or empty state in place of the cards.
export default function MyOrganizationsPage() {
    const { t } = useTranslation();

    const [page, setPage] = useState(1);

    const myOrganizationsQuery = useQuery({
        queryKey: organizationsQueryKeys.myOrganizationsPage(page),
        queryFn: () => fetchMyOrganizationsQuery(page),
        // Keeps the last page on screen while the next one loads, so the header and page numbers don't jump.
        placeholderData: keepPreviousData,
    });

    // A failed first load shows the error with a retry; otherwise an empty page means no organizations.
    const emptyComponent = myOrganizationsQuery.isError ? (
        <ErrorComponent query={myOrganizationsQuery} className="pt-16" />
    ) : (
        <MyOrganizationsEmpty />
    );

    const hasOrganizations = (myOrganizationsQuery.data?.totalItems ?? 0) > 0;
    // False while loading, so the card only appears once Rust has said something is waiting.
    const hasPendingInvitation = myOrganizationsQuery.data?.hasPendingInvitation ?? false;
    const hasPendingJoinRequest = myOrganizationsQuery.data?.hasPendingJoinRequest ?? false;

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1">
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
                EmptyComponent={emptyComponent}
                renderItem={({ item }) => (
                    <MyOrganizationCard
                        organization={item}
                        fetchedAt={myOrganizationsQuery.dataUpdatedAt}
                    />
                )}
                keyExtractor={(organization) => organization.id}
                recycleItems
            />
        </View>
    );
}
