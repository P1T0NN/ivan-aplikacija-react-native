// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { OrganizationInvitationCard } from "@/components/pages/(protected)/(organization)/members/join-requests-and-invitations/invitation-card/organization-invitation-card";
import { OrganizationJoinRequestsAndInvitationsLoading } from "@/components/pages/(protected)/(organization)/members/join-requests-and-invitations/loading/organization-join-requests-and-invitations-loading";
import { OrganizationInvitationsListEmpty } from "@/components/pages/(protected)/(organization)/members/join-requests-and-invitations/invitations-list/organization-invitations-list-empty";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchOrganizationInvitationsQuery } from "@/features/organizations/queries/fetchOrganizationInvitationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

type OrganizationInvitationsListProps = {
    // Above the cards: the screen's tab control.
    ListHeaderComponent?: React.ReactElement;
};

// The Invitations tab: invitations the organization sent that nobody accepted yet, expired ones included (marked),
// newest first, one page at a time. Only shown with invite_members.
export function OrganizationInvitationsList({ ListHeaderComponent }: OrganizationInvitationsListProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const { page, setPage } = usePagination();

    const invitationsQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationInvitationsPage(organizationId, page),
        queryFn: () => fetchOrganizationInvitationsQuery(organizationId, page),
        placeholderData: keepPreviousData,
    });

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
            EmptyComponent={<OrganizationInvitationsListEmpty query={invitationsQuery} />}
            renderItem={({ item }) => (
                <OrganizationInvitationCard
                    invitation={item}
                    fetchedAt={invitationsQuery.dataUpdatedAt}
                />
            )}
            keyExtractor={(invitation) => invitation.id}
        />
    );
}
