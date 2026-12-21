// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

/**
 * The signed-in user leaves the organization. Anyone may, except the owner, who must transfer ownership first.
 * Rust answers 204; 404 if they're not a member anymore, 409 for the owner. `mutate(organizationId)`.
 * Not optimistic: an important action, so "Left" only shows once it really happened.
 */
export const leaveOrganization = appMutationOptions({
    mutationFn: (organizationId: string) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.leaveOrganization(organizationId), {
            method: "POST",
        }).match(
            () => undefined,
            throwAppError({
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
                409: "ErrorMessages.Organizations.OWNER_CANNOT_LEAVE",
            }),
        ),
    invalidates: () => organizationsQueryKeys.organizations(),
});
