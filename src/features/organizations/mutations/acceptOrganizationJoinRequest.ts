// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { optimisticMutationOptions } from "@/lib/tanstackQuery/optimisticMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationJoinRequest } from "@/features/organizations/types/organizationsTypes";

type AcceptOrganizationJoinRequestInput = {
    organizationId: string;
    joinRequestId: string;
};

/**
 * Accepts a join request: the person who asked joins with the default role (204). Needs manage_join_requests.
 * Rust answers 404 if the request is gone, 403 without the permission, 409 if it was already answered or the person
 * is already a member.
 * Optimistic: the request leaves the list at once. The new member shows in the members list only after the refetch:
 * their role and join date come from Rust.
 */
export const acceptOrganizationJoinRequest = optimisticMutationOptions({
    mutationFn: ({ organizationId, joinRequestId }: AcceptOrganizationJoinRequestInput) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.acceptOrganizationJoinRequest(organizationId, joinRequestId),
            { method: "POST" },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.JOIN_REQUEST_NOT_FOUND",
                409: "ErrorMessages.Organizations.JOIN_REQUEST_ANSWERED_OR_ALREADY_MEMBER",
            }),
        ),
    removeFromPages: {
        queryKey: ({ organizationId }) => organizationsQueryKeys.organizationJoinRequests(organizationId),
        isItemToRemove: (joinRequest: OrganizationJoinRequest, { joinRequestId }) =>
            joinRequest.id === joinRequestId,
    },
    // The members list and the Members tab's pending card too.
    invalidates: () => organizationsQueryKeys.organizations(),
});
