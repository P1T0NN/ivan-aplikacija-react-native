// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

/**
 * Declines an invitation from the user's invitations list: Rust deletes it (204). 404 if it's already gone,
 * 409 if it was already accepted. `mutate(invitationId)`.
 */
export const declineMyOrganizationInvitation = appMutationOptions({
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
    // The pending card on the Organizations list too.
    invalidates: () => organizationsQueryKeys.organizations(),
});
