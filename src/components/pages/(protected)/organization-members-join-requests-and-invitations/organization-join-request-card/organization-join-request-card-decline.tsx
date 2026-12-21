// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useOptimisticMutation } from "@/lib/tanstackQuery/useOptimisticMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { declineOrganizationJoinRequest } from "@/features/organizations/mutations/declineOrganizationJoinRequest";

// TYPES
import type { OrganizationJoinRequest } from "@/features/organizations/types/organizationsTypes";

type OrganizationJoinRequestCardDeclineProps = {
    organizationId: string;
    // The whole request: its id to decline, the person's name for the dialog.
    joinRequest: OrganizationJoinRequest;
};

// "Decline", after an "Are you sure?": the person sees "Declined" in their requests and can ask again later. The card
// goes away at once, while Rust declines it; if Rust refuses, it comes back with an error toast. Outline, not red: it
// can be undone by a new request.
export function OrganizationJoinRequestCardDecline({
    organizationId,
    joinRequest,
}: OrganizationJoinRequestCardDeclineProps) {
    const { t } = useTranslation();

    const declineJoinRequestMutation = useOptimisticMutation(declineOrganizationJoinRequest, {
        successMessage: t(
            "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardDecline.declined",
        ),
    });

    // The dialog closes right away: the card is already gone, so there's nothing to wait for.
    const handleDeclineJoinRequest = (close: () => void) => {
        declineJoinRequestMutation.mutate({ organizationId, joinRequestId: joinRequest.id });
        close();
    };

    return (
        // ConfirmActionButton takes no className: the wrapper gives it half of the row.
        <View className="flex-1">
            <ConfirmActionButton
                label={t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardDecline.decline",
                )}
                title={t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardDecline.declineTitle",
                    { name: joinRequest.name },
                )}
                description={t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardDecline.declineDescription",
                )}
                isPending={declineJoinRequestMutation.isPending}
                errorMessage={declineJoinRequestMutation.errorMessage}
                onOpen={declineJoinRequestMutation.reset}
                onConfirm={handleDeclineJoinRequest}
            />
        </View>
    );
}
