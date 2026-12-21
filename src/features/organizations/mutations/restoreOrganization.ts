// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

/**
 * The owner restores an archived organization within its 30 days; it comes back exactly as it was.
 * Rust answers 204; 404 if the user isn't its owner, 409 if it isn't archived or the restore period has ended.
 * `mutate(organizationId)`.
 * Not optimistic: the 30 days may have just run out, and a wrong "Restored" would confuse.
 */
export const restoreOrganization = appMutationOptions({
    mutationFn: (organizationId: string) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.restoreOrganization(organizationId), {
            method: "POST",
        }).match(
            () => undefined,
            throwAppError({
                409: "ErrorMessages.Organizations.CANNOT_RESTORE",
            }),
        ),
    invalidates: () => organizationsQueryKeys.organizations(),
});
