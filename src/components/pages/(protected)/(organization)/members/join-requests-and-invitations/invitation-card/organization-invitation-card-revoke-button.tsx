// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { revokeOrganizationInvitation } from "@/features/organizations/mutations/revokeOrganizationInvitation";

// TYPES
import type { OrganizationInvitation } from "@/features/organizations/types/organizationsTypes";

type OrganizationInvitationCardRevokeButtonProps = {
    invitation: OrganizationInvitation;
};

// "Revoke invitation": red, after an "Are you sure?". They can no longer accept it in the app.
export function OrganizationInvitationCardRevokeButton({
    invitation,
}: OrganizationInvitationCardRevokeButtonProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const revokeInvitationMutation = useAppMutation(revokeOrganizationInvitation, {
        successMessage: t(
            "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationCardRevokeButton.revoked",
        ),
    });

    const handleRevokeInvitation = (close: () => void) => {
        revokeInvitationMutation.mutate({ organizationId, invitationId: invitation.id }, { onSuccess: close });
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
            mutation={revokeInvitationMutation}
            onConfirm={handleRevokeInvitation}
        />
    );
}
