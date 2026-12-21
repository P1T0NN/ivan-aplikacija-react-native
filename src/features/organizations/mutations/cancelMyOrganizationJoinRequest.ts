// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { optimisticMutationOptions } from "@/lib/tanstackQuery/optimisticMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { MyOrganizationJoinRequest } from "@/features/organizations/types/organizationsTypes";

/**
 * Cancels one of the user's pending join requests: Rust deletes it (204). 404 if it's already gone, 409 if the owner
 * already accepted or declined it. `mutate(joinRequestId)`.
 * Optimistic: the request leaves the list at once.
 */
export const cancelMyOrganizationJoinRequest = optimisticMutationOptions({
    mutationFn: (joinRequestId: string) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.cancelMyOrganizationJoinRequest(joinRequestId),
            { method: "POST" },
        ).match(
            () => undefined,
            throwAppError({
                404: "ErrorMessages.Organizations.JOIN_REQUEST_NOT_FOUND",
                409: "ErrorMessages.Organizations.JOIN_REQUEST_ALREADY_DECIDED",
            }),
        ),
    removeFromPages: {
        queryKey: () => organizationsQueryKeys.myJoinRequests(),
        isItemToRemove: (joinRequest: MyOrganizationJoinRequest, joinRequestId) =>
            joinRequest.id === joinRequestId,
    },
    // The pending card on the Organizations list too.
    invalidates: () => organizationsQueryKeys.organizations(),
});
