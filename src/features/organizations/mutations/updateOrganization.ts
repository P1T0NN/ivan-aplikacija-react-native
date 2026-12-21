// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { updateOrganizationSchema } from "@/features/organizations/schemas/updateOrganizationSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { UpdateOrganizationOutputSchema } from "@/features/organizations/schemas/updateOrganizationSchema";

/**
 * Renames the organization; the slug never changes. Needs edit_organization.
 * `mutate({ organizationId, ...form.changes })`: only what changed is sent.
 * Rust answers 204; 404 if the user isn't a member or it's archived, 403 without the permission, 422 if the name
 * breaks the naming rules (updateOrganizationSchema catches that first).
 * Not optimistic: a form, and Rust checks the name.
 */
export const updateOrganization = appMutationOptions({
    mutationFn: ({ organizationId, name }: UpdateOrganizationOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.updateOrganization(organizationId), {
            method: "PATCH",
            body: { name },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
            }),
        ),
    schema: updateOrganizationSchema,
    // The new name shows everywhere: list, header, settings.
    invalidates: () => organizationsQueryKeys.organizations(),
});
