// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useIsMutating } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { declineOrganizationJoinRequest } from "@/features/organizations/mutations/declineOrganizationJoinRequest";
import { organizationsMutationKeys } from "@/features/organizations/data/organizationsMutationKeysData";

// TYPES
import type { OrganizationJoinRequest } from "@/features/organizations/types/organizationsTypes";

type OrganizationJoinRequestCardDeclineProps = {
    // The whole request: its id to decline, the person's name for the dialog.
    joinRequest: OrganizationJoinRequest;
};

// "Decline", after an "Are you sure?": the person sees "Declined" in their requests and can ask again later. Outline,
// not red: it can be undone by a new request.
export function OrganizationJoinRequestCardDecline({
    joinRequest,
}: OrganizationJoinRequestCardDeclineProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    // Shared with Accept, so both buttons wait while either request runs, also after its dialog was closed.
    const mutationKey = organizationsMutationKeys.answerOrganizationJoinRequest(joinRequest.id);
    const isAnswering = useIsMutating({ mutationKey }) > 0;

    const declineJoinRequestMutation = useAppMutation(declineOrganizationJoinRequest, {
        mutationKey,
        successMessage: t(
            "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardDecline.declined",
        ),
    });

    const handleDeclineJoinRequest = (close: () => void) => {
        declineJoinRequestMutation.mutate({ organizationId, joinRequestId: joinRequest.id }, { onSuccess: close });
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
                disabled={isAnswering}
                mutation={declineJoinRequestMutation}
                onConfirm={handleDeclineJoinRequest}
            />
        </View>
    );
}
