// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type AcceptOrganizationJoinRequestInput = {
    organizationId: string;
    joinRequestId: string;
};

/**
 * Accepts a join request: the person who asked joins with the default role (204). Needs manage_join_requests.
 * Rust answers 404 if the request is gone, 403 without the permission, 409 if it was already answered or the person
 * is already a member.
 */
export const acceptOrganizationJoinRequest = appMutationOptions({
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
    // The members list and the Members tab's pending card too.
    invalidates: () => organizationsQueryKeys.organizations(),
});
