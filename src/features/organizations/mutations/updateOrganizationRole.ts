// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { updateOrganizationRoleSchema } from "@/features/organizations/schemas/updateOrganizationRoleSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { UpdateOrganizationRoleOutputSchema } from "@/features/organizations/schemas/updateOrganizationRoleSchema";

/**
 * Renames a role and/or replaces its permissions. Needs manage_roles. The owner role can't be edited (the edit screen
 * never offers it). `mutate({ organizationId, roleId, name?, permissions? })`: only what changed is sent; Rust puts
 * `permissions` in place of the whole old list.
 * Rust answers 204; 404 if the user isn't a member or the role was deleted, 403 without the permission, 409 if another
 * role already has that name (or it's the owner role), 422 if the name isn't 1 to 50 characters.
 * Not optimistic: a form, and Rust may refuse the name.
 */
export const updateOrganizationRole = appMutationOptions({
    mutationFn: ({ organizationId, roleId, name, permissions }: UpdateOrganizationRoleOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.updateOrganizationRole(organizationId, roleId), {
            method: "PATCH",
            body: { name, permissions },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.ROLE_NOT_FOUND",
                409: "ErrorMessages.Organizations.ROLE_NAME_TAKEN",
            }),
        ),
    schema: updateOrganizationRoleSchema,
    // The role's page, the Roles tab, the picker, and the members (their role name) and the user's own permissions,
    // if it's their role.
    invalidates: ({ organizationId }) => organizationsQueryKeys.organization(organizationId),
});
