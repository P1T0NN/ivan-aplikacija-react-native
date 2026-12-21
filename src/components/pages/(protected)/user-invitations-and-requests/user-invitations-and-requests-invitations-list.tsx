// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { UserInvitationsAndRequestsLoading } from "@/components/pages/(protected)/user-invitations-and-requests/loading/user-invitations-and-requests-loading";
import { UserInvitationsAndRequestsInvitationCard } from "@/components/pages/(protected)/user-invitations-and-requests/user-invitations-and-requests-invitation-card";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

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

    const theme = THEME[useColorScheme()];

    const [page, setPage] = useState(1);

    const invitationsQuery = useQuery({
        queryKey: organizationsQueryKeys.myInvitationsPage(page),
        queryFn: () => fetchMyOrganizationInvitationsQuery(page),
        placeholderData: keepPreviousData,
    });

    const emptyComponent = invitationsQuery.isError ? (
        <ErrorComponent query={invitationsQuery} className="pt-16" />
    ) : (
        <View className="items-center gap-4 px-8 pt-16">
            <View className="size-20 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "envelope.open", android: "drafts" }}
                    size={34}
                    tintColor={theme.mutedForeground}
                />
            </View>
            <View className="max-w-xs items-center gap-1.5">
                <Text className="text-center text-lg font-semibold">
                    {t(
                        "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationsList.emptyTitle",
                    )}
                </Text>
                <Text variant="muted" className="text-center">
                    {t(
                        "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationsList.emptyDescription",
                    )}
                </Text>
            </View>
        </View>
    );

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
            EmptyComponent={emptyComponent}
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
