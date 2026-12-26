// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type DeclineOrganizationJoinRequestInput = {
    organizationId: string;
    joinRequestId: string;
};

/**
 * Declines a join request: Rust marks it declined (204), and the person sees "Declined" in their requests. Needs
 * manage_join_requests. Rust answers 404 if the request is gone, 403 without the permission, 409 if it was already
 * answered.
 */
export const declineOrganizationJoinRequest = appMutationOptions({
    mutationFn: ({ organizationId, joinRequestId }: DeclineOrganizationJoinRequestInput) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.declineOrganizationJoinRequest(organizationId, joinRequestId),
            { method: "POST" },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.JOIN_REQUEST_NOT_FOUND",
                409: "ErrorMessages.Organizations.JOIN_REQUEST_ALREADY_ANSWERED",
            }),
        ),
    // The Members tab's pending card too.
    invalidates: () => organizationsQueryKeys.organizations(),
});
