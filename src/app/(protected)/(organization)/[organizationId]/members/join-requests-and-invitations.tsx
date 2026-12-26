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
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationInvitationsList } from "@/components/pages/(protected)/(organization)/members/join-requests-and-invitations/invitations-list/organization-invitations-list";
import { OrganizationJoinRequestsList } from "@/components/pages/(protected)/(organization)/members/join-requests-and-invitations/join-requests-list/organization-join-requests-list";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";
import { useColorScheme } from "@/hooks/useColorScheme";

// QUERIES
import { fetchOrganizationJoinRequestsQuery } from "@/features/organizations/queries/fetchOrganizationJoinRequestsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// TYPES
import type { NativeSegmentedControlChangeEvent } from "@expo/ui/community/segmented-control";

type JoinRequestsAndInvitationsTab = "requests" | "invitations";

// The organization's join requests (to accept or decline) and the invitations it sent (to follow or revoke), as two
// tabs of a native segmented control, like the user's own invitations-and-requests screen. Opened from the card on
// the Members tab, which picks the tab with ?tab=: requests when one is waiting (it needs the user), otherwise
// invitations.
// Each tab needs its own permission (manage_join_requests, invite_members), so a role with only one sees just that
// list, without the control: Rust would answer 403 to the other. The current organization
// says which ones the user has.
export default function OrganizationMembersJoinRequestsAndInvitationsPage() {
    const { t } = useTranslation();

    const colorScheme = useColorScheme();
    const { organizationId, tab } = useLocalSearchParams<{
        organizationId: string;
        tab?: string;
    }>();

    const [selectedTab, setSelectedTab] = useState<JoinRequestsAndInvitationsTab>(
        tab === "invitations" ? "invitations" : "requests",
    );

    const organization = useCurrentOrganization();

    const canManageJoinRequests =
        hasOrganizationPermission(organization, "manage_join_requests");
    const canInviteMembers =
        hasOrganizationPermission(organization, "invite_members");

    // Only for the count on the Join requests segment. Same key as that tab's first page, so it's one request,
    // shared with the list.
    const joinRequestsCountQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationJoinRequestsPage(organizationId, 1),
        queryFn: () => fetchOrganizationJoinRequestsQuery(organizationId, 1),
        enabled: canManageJoinRequests,
    });
    const joinRequestCount = joinRequestsCountQuery.data?.totalItems ?? 0;

    // In segment order: the tabs this role may use.
    const availableTabs: JoinRequestsAndInvitationsTab[] = [];
    if (canManageJoinRequests) availableTabs.push("requests");
    if (canInviteMembers) availableTabs.push("invitations");

    // The tab asked for, unless the role can't use it: then the one it can.
    const visibleTab = availableTabs.includes(selectedTab) ? selectedTab : availableTabs[0];

    const joinRequestsSegmentLabel =
        joinRequestCount > 0
            ? t("OrganizationMembersJoinRequestsAndInvitationsPage.joinRequestsWithCount", {
                  count: joinRequestCount,
              })
            : t("OrganizationMembersJoinRequestsAndInvitationsPage.joinRequests");

    const segmentLabels = availableTabs.map((availableTab) =>
        availableTab === "requests"
            ? joinRequestsSegmentLabel
            : t("OrganizationMembersJoinRequestsAndInvitationsPage.invitations"),
    );

    const selectedSegmentIndex = availableTabs.indexOf(visibleTab);

    const handleTabChange = (event: NativeSegmentedControlChangeEvent) => {
        setSelectedTab(availableTabs[event.nativeEvent.selectedSegmentIndex]);
    };

    const screenOptions = (
        <Stack.Screen
            options={{ title: t("OrganizationMembersJoinRequestsAndInvitationsPage.title") }}
        />
    );

    // A role with neither permission (e.g. it changed while the card was on screen).
    if (visibleTab === undefined) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission />
            </>
        );
    }

    // The list's header, not a View above the list: on iOS the native header floats over the screen, and only the
    // list's own inset (contentInsetAdjustmentBehavior) moves its content below it. Only with both tabs.
    const segmentedControl =
        availableTabs.length > 1 ? (
            <View className="px-5 pb-3 pt-3">
                <SegmentedControl
                    values={segmentLabels}
                    selectedIndex={selectedSegmentIndex}
                    onChange={handleTabChange}
                    appearance={colorScheme}
                    accessibilityLabel={t(
                        "OrganizationMembersJoinRequestsAndInvitationsPage.title",
                    )}
                />
            </View>
        ) : undefined;

    return (
        <View className="flex-1 bg-background">
            {screenOptions}

            {visibleTab === "requests" ? (
                <OrganizationJoinRequestsList ListHeaderComponent={segmentedControl} />
            ) : (
                <OrganizationInvitationsList ListHeaderComponent={segmentedControl} />
            )}
        </View>
    );
}
