// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { AlertCard } from "@/components/ui/custom-components/alert-card/alert-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

type OrganizationMembersPendingAlertProps = {
    hasPendingJoinRequests: boolean;
    hasPendingInvitations: boolean;
};

// A tappable card under the Members title when something is waiting: people who asked to join with the join code,
// invitations sent that nobody accepted yet, or both. It opens the screen that lists them. Nothing waiting: nothing
// shown. Rust only says true when the user's role may manage them, so no permission check here.
// The organization's side of MyOrganizationsPendingAlert. A join request needs the user to act (accept or decline);
// sent invitations alone only need waiting.
export function OrganizationMembersPendingAlert({
    hasPendingJoinRequests,
    hasPendingInvitations,
}: OrganizationMembersPendingAlertProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    if (!hasPendingJoinRequests && !hasPendingInvitations) return null;

    const isActionNeeded = hasPendingJoinRequests;

    let title = t("OrganizationMembersPage.OrganizationMembersPendingAlert.invitationsTitle");
    let description = t(
        "OrganizationMembersPage.OrganizationMembersPendingAlert.invitationsDescription",
    );

    if (hasPendingJoinRequests && hasPendingInvitations) {
        title = t("OrganizationMembersPage.OrganizationMembersPendingAlert.bothTitle");
        description = t(
            "OrganizationMembersPage.OrganizationMembersPendingAlert.bothDescription",
        );
    } else if (hasPendingJoinRequests) {
        title = t("OrganizationMembersPage.OrganizationMembersPendingAlert.joinRequestsTitle");
        description = t(
            "OrganizationMembersPage.OrganizationMembersPendingAlert.joinRequestsDescription",
        );
    }

    const icon = isActionNeeded
        ? ({ ios: "person.badge.plus", android: "person_add" } as const)
        : ({ ios: "envelope", android: "mail" } as const);

    const handleOpenJoinRequestsAndInvitations = () => {
        // Opens on what needs the user: the join requests when one is waiting, otherwise the invitations.
        router.push({
            pathname: "/[organizationId]/members/join-requests-and-invitations",
            params: { organizationId, tab: isActionNeeded ? "requests" : "invitations" },
        });
    };

    return (
        <AlertCard
            icon={icon}
            title={title}
            description={description}
            isActionNeeded={isActionNeeded}
            onPress={handleOpenJoinRequestsAndInvitations}
        />
    );
}
