// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationJoinRequestCardAccept } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/organization-join-request-card/organization-join-request-card-accept";
import { OrganizationJoinRequestCardDecline } from "@/components/pages/(protected)/organization-members-join-requests-and-invitations/organization-join-request-card/organization-join-request-card-decline";

// UTILS
import { formatShortDate } from "@/utils/formatShortDate";

// TYPES
import type { OrganizationJoinRequest } from "@/features/organizations/types/organizationsTypes";

type OrganizationJoinRequestCardProps = {
    organizationId: string;
    joinRequest: OrganizationJoinRequest;
};

// Someone who asked to join with the join code: who they are, when they asked, and two buttons to answer, each
// asking "Are you sure?" first. It needs the user, so the buttons are big and side by side. Each button owns its
// request; they share a mutation key, so while either runs, both wait.
export function OrganizationJoinRequestCard({
    organizationId,
    joinRequest,
}: OrganizationJoinRequestCardProps) {
    const { t, i18n } = useTranslation();

    return (
        <View className="mx-5 mb-3 gap-4 rounded-2xl border border-foreground/15 bg-card p-4">
            <View className="flex-row items-center gap-3">
                <OrganizationMemberAvatar name={joinRequest.name} image={joinRequest.image} />

                <View className="flex-1 gap-0.5">
                    <Text className="text-base font-semibold" numberOfLines={1}>
                        {joinRequest.name}
                    </Text>
                    <Text variant="muted" numberOfLines={1}>
                        {joinRequest.email}
                    </Text>
                    <Text variant="muted" className="text-xs">
                        {t(
                            "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCard.requestedOn",
                            { date: formatShortDate(joinRequest.createdAt, i18n.language) },
                        )}
                    </Text>
                </View>
            </View>

            <View className="flex-row gap-3">
                <OrganizationJoinRequestCardDecline
                    organizationId={organizationId}
                    joinRequest={joinRequest}
                />

                <OrganizationJoinRequestCardAccept
                    organizationId={organizationId}
                    joinRequest={joinRequest}
                />
            </View>
        </View>
    );
}
