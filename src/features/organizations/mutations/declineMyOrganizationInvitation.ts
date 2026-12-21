// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { optimisticMutationOptions } from "@/lib/tanstackQuery/optimisticMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { MyOrganizationInvitation } from "@/features/organizations/types/organizationsTypes";

/**
 * Declines an invitation from the user's invitations list: Rust deletes it (204). 404 if it's already gone,
 * 409 if it was already accepted. `mutate(invitationId)`.
 * Optimistic: the invitation leaves the list at once.
 */
export const declineMyOrganizationInvitation = optimisticMutationOptions({
    mutationFn: (invitationId: string) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.declineMyOrganizationInvitation(invitationId),
            { method: "POST" },
        ).match(
            () => undefined,
            throwAppError({
                404: "ErrorMessages.Organizations.INVITATION_NOT_AVAILABLE",
                409: "ErrorMessages.Organizations.INVITATION_ALREADY_ACCEPTED",
            }),
        ),
    removeFromPages: {
        queryKey: () => organizationsQueryKeys.myInvitations(),
        isItemToRemove: (invitation: MyOrganizationInvitation, invitationId) => invitation.id === invitationId,
    },
    // The pending card on the Organizations list too.
    invalidates: () => organizationsQueryKeys.organizations(),
});
