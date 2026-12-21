// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { AcceptMyOrganizationInvitationResponse } from "@/features/organizations/types/organizationsTypes";

/**
 * Accepts an invitation from the user's invitations list: they become a member right away.
 * Resolves with the organization's id, so the screen can open it. Rust answers 404 if the invitation or organization
 * is gone, 409 if it was already accepted, has expired, or the user is already a member. `mutate(invitationId)`.
 * Not optimistic: the organization it opens only comes from Rust.
 */
export const acceptMyOrganizationInvitation = appMutationOptions({
    mutationFn: (invitationId: string) =>
        rustApiFetch<AcceptMyOrganizationInvitationResponse>(
            RUST_API_ROUTE_PATHS.organizations.acceptMyOrganizationInvitation(invitationId),
            { method: "POST" },
        ).match(
            (acceptResponse) => acceptResponse,
            throwAppError({
                404: "ErrorMessages.Organizations.INVITATION_NOT_AVAILABLE",
                409: "ErrorMessages.Organizations.INVITATION_CANNOT_BE_ACCEPTED",
            }),
        ),
    // The organizations list, these invitations and the pending card on the list.
    invalidates: () => organizationsQueryKeys.organizations(),
});
