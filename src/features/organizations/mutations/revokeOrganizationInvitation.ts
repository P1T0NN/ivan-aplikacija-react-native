// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type RevokeOrganizationInvitationInput = {
    organizationId: string;
    invitationId: string;
};

/**
 * Cancels an open invitation: the invited person can no longer accept it (204). Needs invite_members.
 * Rust answers 404 if the invitation is gone, 403 without the permission, 409 if it was already accepted.
 */
export const revokeOrganizationInvitation = appMutationOptions({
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
    // The Members tab's pending card too, if it was the last open invitation.
    invalidates: () => organizationsQueryKeys.organizations(),
});
