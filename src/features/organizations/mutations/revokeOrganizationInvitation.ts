// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { optimisticMutationOptions } from "@/lib/tanstackQuery/optimisticMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationInvitation } from "@/features/organizations/types/organizationsTypes";

type RevokeOrganizationInvitationInput = {
    organizationId: string;
    invitationId: string;
};

/**
 * Cancels an open invitation: the invited person can no longer accept it (204). Needs invite_members.
 * Rust answers 404 if the invitation is gone, 403 without the permission, 409 if it was already accepted.
 * Optimistic: the invitation leaves the list at once.
 */
export const revokeOrganizationInvitation = optimisticMutationOptions({
    mutationFn: ({ organizationId, invitationId }: RevokeOrganizationInvitationInput) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.revokeOrganizationInvitation(organizationId, invitationId),
            { method: "DELETE" },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.INVITATION_NOT_AVAILABLE",
                409: "ErrorMessages.Organizations.INVITATION_ALREADY_ACCEPTED",
            }),
        ),
    removeFromPages: {
        queryKey: ({ organizationId }) => organizationsQueryKeys.organizationInvitations(organizationId),
        isItemToRemove: (invitation: OrganizationInvitation, { invitationId }) => invitation.id === invitationId,
    },
    // The Members tab's pending card too, if it was the last open invitation.
    invalidates: () => organizationsQueryKeys.organizations(),
});
