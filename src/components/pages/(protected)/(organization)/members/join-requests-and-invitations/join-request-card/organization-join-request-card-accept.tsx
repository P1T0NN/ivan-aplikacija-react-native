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
import { acceptOrganizationJoinRequest } from "@/features/organizations/mutations/acceptOrganizationJoinRequest";
import { organizationsMutationKeys } from "@/features/organizations/data/organizationsMutationKeysData";

// TYPES
import type { OrganizationJoinRequest } from "@/features/organizations/types/organizationsTypes";

type OrganizationJoinRequestCardAcceptProps = {
    // The whole request: its id to accept, the person's name for the dialog and the success message.
    joinRequest: OrganizationJoinRequest;
};

// "Accept", after an "Are you sure?": the person joins with the default role. The filled button of the pair:
// the main answer.
export function OrganizationJoinRequestCardAccept({
    joinRequest,
}: OrganizationJoinRequestCardAcceptProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    // Shared with Decline, so both buttons wait while either request runs, also after its dialog was closed.
    const mutationKey = organizationsMutationKeys.answerOrganizationJoinRequest(joinRequest.id);
    const isAnswering = useIsMutating({ mutationKey }) > 0;

    const acceptJoinRequestMutation = useAppMutation(acceptOrganizationJoinRequest, {
        mutationKey,
        successMessage: t(
            "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardAccept.accepted",
            { name: joinRequest.name },
        ),
    });

    const handleAcceptJoinRequest = (close: () => void) => {
        acceptJoinRequestMutation.mutate({ organizationId, joinRequestId: joinRequest.id }, { onSuccess: close });
    };

    return (
        // ConfirmActionButton takes no className: the wrapper gives it half of the row.
        <View className="flex-1">
            <ConfirmActionButton
                label={t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardAccept.accept",
                )}
                title={t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardAccept.acceptTitle",
                    { name: joinRequest.name },
                )}
                description={t(
                    "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardAccept.acceptDescription",
                )}
                triggerVariant="default"
                disabled={isAnswering}
                mutation={acceptJoinRequestMutation}
                onConfirm={handleAcceptJoinRequest}
            />
        </View>
    );
}
