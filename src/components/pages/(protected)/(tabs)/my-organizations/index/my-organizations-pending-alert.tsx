// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { AlertCard } from "@/components/ui/custom-components/alert-card/alert-card";

type MyOrganizationsPendingAlertProps = {
    hasPendingInvitation: boolean;
    hasPendingJoinRequest: boolean;
};

// A tappable card under the Organizations title when something is waiting: an invitation to answer, a join request
// the owner hasn't answered, or both. It opens the screen that lists them. Nothing waiting: nothing shown.
// An invitation needs the user to act (accept or decline); a join request alone only needs waiting.
export function MyOrganizationsPendingAlert({
    hasPendingInvitation,
    hasPendingJoinRequest,
}: MyOrganizationsPendingAlertProps) {
    const { t } = useTranslation();

    if (!hasPendingInvitation && !hasPendingJoinRequest) return null;

    const isActionNeeded = hasPendingInvitation;

    let title = t("MyOrganizationsPage.MyOrganizationsPendingAlert.joinRequestTitle");
    let description = t("MyOrganizationsPage.MyOrganizationsPendingAlert.joinRequestDescription");

    if (hasPendingInvitation && hasPendingJoinRequest) {
        title = t("MyOrganizationsPage.MyOrganizationsPendingAlert.bothTitle");
        description = t("MyOrganizationsPage.MyOrganizationsPendingAlert.bothDescription");
    } else if (hasPendingInvitation) {
        title = t("MyOrganizationsPage.MyOrganizationsPendingAlert.invitationTitle");
        description = t("MyOrganizationsPage.MyOrganizationsPendingAlert.invitationDescription");
    }

    const icon = isActionNeeded
        ? ({ ios: "envelope.fill", android: "mail" } as const)
        : ({ ios: "clock.fill", android: "schedule" } as const);

    const handleOpenInvitationsAndRequests = () => {
        // Opens on what needs the user: the invitations when one is waiting, otherwise their requests.
        router.push({
            pathname: "/my-organizations/invitations-and-requests",
            params: { tab: isActionNeeded ? "invitations" : "requests" },
        });
    };

    return (
        <AlertCard
            icon={icon}
            title={title}
            description={description}
            isActionNeeded={isActionNeeded}
            onPress={handleOpenInvitationsAndRequests}
            className="mx-5 mb-2"
        />
    );
}
