// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { UserInvitationsAndRequestsLoading } from "@/components/pages/(protected)/user-invitations-and-requests/loading/user-invitations-and-requests-loading";
import { UserInvitationsAndRequestsJoinCard } from "@/components/pages/(protected)/user-invitations-and-requests/user-invitations-and-requests-join-card";
import { UserInvitationsAndRequestsJoinListEmpty } from "@/components/pages/(protected)/user-invitations-and-requests/user-invitations-and-requests-join-list/user-invitations-and-requests-join-list-empty";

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

    const [page, setPage] = useState(1);

    const joinRequestsQuery = useQuery({
        queryKey: organizationsQueryKeys.myJoinRequestsPage(page),
        queryFn: () => fetchMyOrganizationJoinRequestsQuery(page),
        placeholderData: keepPreviousData,
    });

    const emptyComponent = joinRequestsQuery.isError ? (
        <ErrorComponent query={joinRequestsQuery} className="pt-16" />
    ) : (
        <UserInvitationsAndRequestsJoinListEmpty />
    );

    return (
        <LegendListOffset
            query={joinRequestsQuery}
            page={page}
            onPageChange={setPage}
            itemLabel={{
                one: t(
                    "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinList.requestOne",
                ),
                other: t(
                    "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinList.requestOther",
                ),
            }}
            ListHeaderComponent={ListHeaderComponent}
            LoadingComponent={<UserInvitationsAndRequestsLoading />}
            EmptyComponent={emptyComponent}
            renderItem={({ item }) => <UserInvitationsAndRequestsJoinCard joinRequest={item} />}
            keyExtractor={(joinRequest) => joinRequest.id}
        />
    );
}
