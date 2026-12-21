// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationJoinRequestCard } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/organization-join-request-card/organization-join-request-card";
import { OrganizationJoinRequestsAndInvitationsLoading } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/loading/organization-join-requests-and-invitations-loading";
import { OrganizationJoinRequestsListEmpty } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/organization-join-requests-list/organization-join-requests-list-empty";

// QUERIES
import { fetchOrganizationJoinRequestsQuery } from "@/features/organizations/queries/fetchOrganizationJoinRequestsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

type OrganizationJoinRequestsListProps = {
    organizationId: string;
    // Above the cards: the screen's tab control.
    ListHeaderComponent?: React.ReactElement;
};

// The Join requests tab: people who asked to join with the join code and are waiting for an answer, oldest first
// (who waited longest comes first), one page at a time. Only shown with manage_join_requests.
export function OrganizationJoinRequestsList({
    organizationId,
    ListHeaderComponent,
}: OrganizationJoinRequestsListProps) {
    const { t } = useTranslation();

    const [page, setPage] = useState(1);

    const joinRequestsQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationJoinRequestsPage(organizationId, page),
        queryFn: () => fetchOrganizationJoinRequestsQuery(organizationId, page),
        placeholderData: keepPreviousData,
    });

    const emptyComponent = joinRequestsQuery.isError ? (
        <ErrorComponent query={joinRequestsQuery} className="pt-16" />
    ) : (
        <OrganizationJoinRequestsListEmpty />
    );

    return (
        <LegendListOffset
            query={joinRequestsQuery}
            page={page}
            onPageChange={setPage}
            itemLabel={{
                one: t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestsList.requestOne",
                ),
                other: t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestsList.requestOther",
                ),
            }}
            ListHeaderComponent={ListHeaderComponent}
            LoadingComponent={<OrganizationJoinRequestsAndInvitationsLoading />}
            EmptyComponent={emptyComponent}
            renderItem={({ item }) => (
                <OrganizationJoinRequestCard organizationId={organizationId} joinRequest={item} />
            )}
            keyExtractor={(joinRequest) => joinRequest.id}
        />
    );
}
