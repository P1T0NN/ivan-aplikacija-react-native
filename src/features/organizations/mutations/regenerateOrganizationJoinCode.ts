// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationJoinCodeResponse } from "@/features/organizations/types/organizationsTypes";

/**
 * Gives the organization a new join code; the old one stops working. Needs edit_organization.
 * Rust answers 200 with the new code; 404 if the user isn't a member, 403 without the permission.
 * `mutate(organizationId)`. Resolves to the new code, which the screen puts in the cache itself (no refetch needed).
 * Not optimistic: Rust makes the new code.
 */
export const regenerateOrganizationJoinCode = appMutationOptions({
    mutationFn: (organizationId: string) =>
        rustApiFetch<OrganizationJoinCodeResponse>(
            RUST_API_ROUTE_PATHS.organizations.regenerateOrganizationJoinCode(organizationId),
            { method: "POST" },
        ).match(
            (joinCodeResponse) => joinCodeResponse.joinCode,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
            }),
        ),
});
