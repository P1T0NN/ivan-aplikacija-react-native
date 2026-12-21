// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useOptimisticMutation } from "@/lib/tanstackQuery/useOptimisticMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { acceptOrganizationJoinRequest } from "@/features/organizations/mutations/acceptOrganizationJoinRequest";

// TYPES
import type { OrganizationJoinRequest } from "@/features/organizations/types/organizationsTypes";

type OrganizationJoinRequestCardAcceptProps = {
    organizationId: string;
    // The whole request: its id to accept, the person's name for the dialog and the success message.
    joinRequest: OrganizationJoinRequest;
};

// "Accept", after an "Are you sure?": the person joins with the default role. The card goes away at once, while Rust
// accepts it; if Rust refuses, it comes back with an error toast. The filled button of the pair: the main answer.
export function OrganizationJoinRequestCardAccept({
    organizationId,
    joinRequest,
}: OrganizationJoinRequestCardAcceptProps) {
    const { t } = useTranslation();

    const acceptJoinRequestMutation = useOptimisticMutation(acceptOrganizationJoinRequest, {
        successMessage: t(
            "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestCardAccept.accepted",
            { name: joinRequest.name },
        ),
    });

    // The dialog closes right away: the card is already gone, so there's nothing to wait for.
    const handleAcceptJoinRequest = (close: () => void) => {
        acceptJoinRequestMutation.mutate({ organizationId, joinRequestId: joinRequest.id });
        close();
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
                isPending={acceptJoinRequestMutation.isPending}
                errorMessage={acceptJoinRequestMutation.errorMessage}
                onOpen={acceptJoinRequestMutation.reset}
                onConfirm={handleAcceptJoinRequest}
            />
        </View>
    );
}
