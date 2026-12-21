// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { createOrganizationRoleSchema } from "@/features/organizations/schemas/createOrganizationRoleSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { CreateOrganizationRoleOutputSchema } from "@/features/organizations/schemas/createOrganizationRoleSchema";
import type { CreateOrganizationRoleResponse } from "@/features/organizations/types/organizationsTypes";

/**
 * Creates a custom role with a name and the permissions checked. Needs manage_roles.
 * `mutate({ organizationId, name, permissions })` with the raw name: the schema trims and checks it.
 * Rust answers 201 with the new role's id; 404 if the user isn't a member anymore, 403 without the permission,
 * 409 if another role already has that name (ignoring case), 422 if the name isn't 1 to 50 characters (the schema
 * catches that first).
 * Not optimistic: a form, and Rust may refuse the name.
 */
export const createOrganizationRole = appMutationOptions({
    mutationFn: ({ organizationId, name, permissions }: CreateOrganizationRoleOutputSchema) =>
        rustApiFetch<CreateOrganizationRoleResponse>(
            RUST_API_ROUTE_PATHS.organizations.createOrganizationRole(organizationId),
            { method: "POST", body: { name, permissions } },
        ).match(
            (createdRole) => createdRole,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
                409: "ErrorMessages.Organizations.ROLE_NAME_TAKEN",
            }),
        ),
    schema: createOrganizationRoleSchema,
    // The Roles tab and the "Change role" picker.
    invalidates: ({ organizationId }) => organizationsQueryKeys.organization(organizationId),
});
