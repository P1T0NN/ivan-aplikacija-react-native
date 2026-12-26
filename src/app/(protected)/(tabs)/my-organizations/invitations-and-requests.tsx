// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { Stack, useLocalSearchParams } from "expo-router";
import { SegmentedControl } from "@expo/ui/community/segmented-control";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { UserInvitationsAndRequestsInvitationsList } from "@/components/pages/(protected)/(tabs)/my-organizations/invitations-and-requests/user-invitations-and-requests-invitations-list";
import { UserInvitationsAndRequestsJoinList } from "@/components/pages/(protected)/(tabs)/my-organizations/invitations-and-requests/join-list/user-invitations-and-requests-join-list";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// QUERIES
import { fetchMyOrganizationInvitationsQuery } from "@/features/organizations/queries/fetchMyOrganizationInvitationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// TYPES
import type { NativeSegmentedControlChangeEvent } from "@expo/ui/community/segmented-control";

// In segment order: index 0 is Invitations, index 1 is My requests.
const INVITATIONS_AND_REQUESTS_TABS = ["invitations", "requests"] as const;
type InvitationsAndRequestsTab = (typeof INVITATIONS_AND_REQUESTS_TABS)[number];

// The user's invitations (to answer) and join requests (to follow), as two tabs of a native segmented control: two
// different jobs, and each list is paginated on its own. Opened from the card on the Organizations list, which picks
// the tab with ?tab=: invitations when one is waiting (it needs the user), otherwise requests.
export default function MyOrganizationsInvitationsAndRequestsPage() {
    const { t } = useTranslation();

    const colorScheme = useColorScheme();
    const { tab } = useLocalSearchParams<{ tab?: string }>();

    const [selectedTab, setSelectedTab] = useState<InvitationsAndRequestsTab>(
        tab === "requests" ? "requests" : "invitations",
    );

    // Only for the count on the Invitations segment. Same key as the Invitations tab's first page, so it's one
    // request, shared with the list.
    const invitationsCountQuery = useQuery({
        queryKey: organizationsQueryKeys.myInvitationsPage(1),
        queryFn: () => fetchMyOrganizationInvitationsQuery(1),
    });
    const invitationCount = invitationsCountQuery.data?.totalItems ?? 0;

    const invitationsSegmentLabel =
        invitationCount > 0
            ? t("MyOrganizationsInvitationsAndRequestsPage.invitationsWithCount", {
                  count: invitationCount,
              })
            : t("MyOrganizationsInvitationsAndRequestsPage.invitations");

    const segmentLabels = [
        invitationsSegmentLabel,
        t("MyOrganizationsInvitationsAndRequestsPage.myRequests"),
    ];

    const selectedSegmentIndex = INVITATIONS_AND_REQUESTS_TABS.indexOf(selectedTab);

    const handleTabChange = (event: NativeSegmentedControlChangeEvent) => {
        setSelectedTab(INVITATIONS_AND_REQUESTS_TABS[event.nativeEvent.selectedSegmentIndex]);
    };

    // The list's header, not a View above the list: on iOS the native header floats over the screen, and only the
    // list's own inset (contentInsetAdjustmentBehavior) moves its content below it. Above the list, it hid under it.
    const segmentedControl = (
        <View className="px-5 pb-3 pt-3">
            <SegmentedControl
                values={segmentLabels}
                selectedIndex={selectedSegmentIndex}
                onChange={handleTabChange}
                appearance={colorScheme}
                accessibilityLabel={t("MyOrganizationsInvitationsAndRequestsPage.title")}
            />
        </View>
    );

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen
                options={{ title: t("MyOrganizationsInvitationsAndRequestsPage.title") }}
            />

            {selectedTab === "invitations" ? (
                <UserInvitationsAndRequestsInvitationsList ListHeaderComponent={segmentedControl} />
            ) : (
                <UserInvitationsAndRequestsJoinList ListHeaderComponent={segmentedControl} />
            )}
        </View>
    );
}
