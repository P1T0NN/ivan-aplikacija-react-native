// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { UserInvitationsAndRequestsLoading } from "@/components/pages/(protected)/(tabs)/my-organizations/invitations-and-requests/loading/user-invitations-and-requests-loading";
import { UserInvitationsAndRequestsInvitationCard } from "@/components/pages/(protected)/(tabs)/my-organizations/invitations-and-requests/user-invitations-and-requests-invitation-card";
import { UserInvitationsAndRequestsInvitationsListEmpty } from "@/components/pages/(protected)/(tabs)/my-organizations/invitations-and-requests/user-invitations-and-requests-invitations-list-empty";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchMyOrganizationInvitationsQuery } from "@/features/organizations/queries/fetchMyOrganizationInvitationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

type UserInvitationsAndRequestsInvitationsListProps = {
    // Above the cards: the screen's tab control.
    ListHeaderComponent?: React.ReactElement;
};

// The Invitations tab: invitations sent to the user that they can still accept, newest first, one page at a time.
export function UserInvitationsAndRequestsInvitationsList({
    ListHeaderComponent,
}: UserInvitationsAndRequestsInvitationsListProps) {
    const { t } = useTranslation();

    const { page, setPage } = usePagination();

    const invitationsQuery = useQuery({
        queryKey: organizationsQueryKeys.myInvitationsPage(page),
        queryFn: () => fetchMyOrganizationInvitationsQuery(page),
        placeholderData: keepPreviousData,
    });

    return (
        <LegendListOffset
            query={invitationsQuery}
            page={page}
            onPageChange={setPage}
            itemLabel={{
                one: t(
                    "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationsList.invitationOne",
                ),
                other: t(
                    "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationsList.invitationOther",
                ),
            }}
            ListHeaderComponent={ListHeaderComponent}
            LoadingComponent={<UserInvitationsAndRequestsLoading />}
            EmptyComponent={<UserInvitationsAndRequestsInvitationsListEmpty query={invitationsQuery} />}
            renderItem={({ item }) => (
                <UserInvitationsAndRequestsInvitationCard
                    invitation={item}
                    fetchedAt={invitationsQuery.dataUpdatedAt}
                />
            )}
            keyExtractor={(invitation) => invitation.id}
        />
    );
}
