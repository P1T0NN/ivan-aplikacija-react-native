// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type DeleteOrganizationRoleInput = {
    organizationId: string;
    roleId: string;
};

/**
 * Deletes a custom role and its permissions. Needs manage_roles. The owner and default roles can't be deleted (the
 * edit screen never offers it), so a 409 here means members still have the role: they must be moved first.
 * Rust answers 204; 404 if the user isn't a member or the role is already gone, 403 without the permission.
 * Not optimistic: Rust refuses it while the role is in use, which the app can't see from here.
 */
export const deleteOrganizationRole = appMutationOptions({
    mutationFn: ({ organizationId, roleId }: DeleteOrganizationRoleInput) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.deleteOrganizationRole(organizationId, roleId), {
            method: "DELETE",
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.ROLE_NOT_FOUND",
                409: "ErrorMessages.Organizations.ROLE_IN_USE",
            }),
        ),
    // The Roles tab and the "Change role" picker.
    invalidates: ({ organizationId }) => organizationsQueryKeys.organization(organizationId),
});
