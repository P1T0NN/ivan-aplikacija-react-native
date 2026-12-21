// LIBRARIES
import { useTranslation } from "react-i18next";
import { useOptimisticMutation } from "@/lib/tanstackQuery/useOptimisticMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { revokeOrganizationInvitation } from "@/features/organizations/mutations/revokeOrganizationInvitation";

// TYPES
import type { OrganizationInvitation } from "@/features/organizations/types/organizationsTypes";

type OrganizationInvitationCardRevokeButtonProps = {
    organizationId: string;
    invitation: OrganizationInvitation;
};

// "Revoke invitation": red, after an "Are you sure?". They can no longer accept it in the app. The card goes away at once,
// while Rust revokes it; if Rust refuses, it comes back with an error toast.
export function OrganizationInvitationCardRevokeButton({
    organizationId,
    invitation,
}: OrganizationInvitationCardRevokeButtonProps) {
    const { t } = useTranslation();

    const revokeInvitationMutation = useOptimisticMutation(revokeOrganizationInvitation, {
        successMessage: t(
            "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCardRevokeButton.revoked",
        ),
    });

    // The dialog closes right away: the card is already gone, so there's nothing to wait for.
    const handleRevokeInvitation = (close: () => void) => {
        revokeInvitationMutation.mutate({ organizationId, invitationId: invitation.id });
        close();
    };

    return (
        <ConfirmActionButton
            label={t(
                "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCardRevokeButton.revoke",
            )}
            title={t(
                "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCardRevokeButton.revokeTitle",
                { email: invitation.email },
            )}
            description={t(
                "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCardRevokeButton.revokeDescription",
            )}
            destructive
            isPending={revokeInvitationMutation.isPending}
            errorMessage={revokeInvitationMutation.errorMessage}
            onOpen={revokeInvitationMutation.reset}
            onConfirm={handleRevokeInvitation}
        />
    );
}
