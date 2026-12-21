// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationInvitationCard } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/organization-invitation-card/organization-invitation-card";
import { OrganizationJoinRequestsAndInvitationsLoading } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/loading/organization-join-requests-and-invitations-loading";
import { OrganizationInvitationsListEmpty } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/organization-invitations-list/organization-invitations-list-empty";

// QUERIES
import { fetchOrganizationInvitationsQuery } from "@/features/organizations/queries/fetchOrganizationInvitationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

type OrganizationInvitationsListProps = {
    organizationId: string;
    // Above the cards: the screen's tab control.
    ListHeaderComponent?: React.ReactElement;
};

// The Invitations tab: invitations the organization sent that nobody accepted yet, expired ones included (marked),
// newest first, one page at a time. Only shown with invite_members.
export function OrganizationInvitationsList({
    organizationId,
    ListHeaderComponent,
}: OrganizationInvitationsListProps) {
    const { t } = useTranslation();

    const [page, setPage] = useState(1);

    const invitationsQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationInvitationsPage(organizationId, page),
        queryFn: () => fetchOrganizationInvitationsQuery(organizationId, page),
        placeholderData: keepPreviousData,
    });

    const emptyComponent = invitationsQuery.isError ? (
        <ErrorComponent query={invitationsQuery} className="pt-16" />
    ) : (
        <OrganizationInvitationsListEmpty />
    );

    return (
        <LegendListOffset
            query={invitationsQuery}
            page={page}
            onPageChange={setPage}
            itemLabel={{
                one: t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationsList.invitationOne",
                ),
                other: t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationsList.invitationOther",
                ),
            }}
            ListHeaderComponent={ListHeaderComponent}
            LoadingComponent={<OrganizationJoinRequestsAndInvitationsLoading />}
            EmptyComponent={emptyComponent}
            renderItem={({ item }) => (
                <OrganizationInvitationCard
                    organizationId={organizationId}
                    invitation={item}
                    fetchedAt={invitationsQuery.dataUpdatedAt}
                />
            )}
            keyExtractor={(invitation) => invitation.id}
        />
    );
}
