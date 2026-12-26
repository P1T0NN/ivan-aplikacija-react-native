// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { UserInvitationsAndRequestsLoading } from "@/components/pages/(protected)/(tabs)/my-organizations/invitations-and-requests/loading/user-invitations-and-requests-loading";
import { UserInvitationsAndRequestsJoinCard } from "@/components/pages/(protected)/(tabs)/my-organizations/invitations-and-requests/user-invitations-and-requests-join-card";
import { UserInvitationsAndRequestsJoinListEmpty } from "@/components/pages/(protected)/(tabs)/my-organizations/invitations-and-requests/join-list/user-invitations-and-requests-join-list-empty";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchMyOrganizationJoinRequestsQuery } from "@/features/organizations/queries/fetchMyOrganizationJoinRequestsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

type UserInvitationsAndRequestsJoinListProps = {
    // Above the cards: the screen's tab control.
    ListHeaderComponent?: React.ReactElement;
};

// The My requests tab: every join request the user sent (pending, accepted, declined), newest first, one page at a
// time. Empty, it offers the join screen.
export function UserInvitationsAndRequestsJoinList({
    ListHeaderComponent,
}: UserInvitationsAndRequestsJoinListProps) {
    const { t } = useTranslation();

    const { page, setPage } = usePagination();

    const joinRequestsQuery = useQuery({
        queryKey: organizationsQueryKeys.myJoinRequestsPage(page),
        queryFn: () => fetchMyOrganizationJoinRequestsQuery(page),
        placeholderData: keepPreviousData,
    });

    return (
        <LegendListOffset
            query={joinRequestsQuery}
            page={page}
            onPageChange={setPage}
            itemLabel={{
                one: t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinList.requestOne"),
                other: t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinList.requestOther"),
            }}
            ListHeaderComponent={ListHeaderComponent}
            LoadingComponent={<UserInvitationsAndRequestsLoading />}
            EmptyComponent={<UserInvitationsAndRequestsJoinListEmpty query={joinRequestsQuery} />}
            renderItem={({ item }) => <UserInvitationsAndRequestsJoinCard joinRequest={item} />}
            keyExtractor={(joinRequest) => joinRequest.id}
        />
    );
}
