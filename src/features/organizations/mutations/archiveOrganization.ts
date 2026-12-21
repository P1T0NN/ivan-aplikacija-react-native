// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

/**
 * The owner deletes the organization. It's archived: the owner can restore it for 30 days (it stays in their list,
 * dimmed), then Rust deletes it for good. Rust answers 204; 404 if the user isn't a member or it's already archived,
 * 403 if they aren't the owner. `mutate(organizationId)`.
 * Not optimistic: an important action, so "Deleted" only shows once it really is.
 */
export const archiveOrganization = appMutationOptions({
    mutationFn: (organizationId: string) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.archiveOrganization(organizationId), {
            method: "DELETE",
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
            }),
        ),
    invalidates: () => organizationsQueryKeys.organizations(),
});
