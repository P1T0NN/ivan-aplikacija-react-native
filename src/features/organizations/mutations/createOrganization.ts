// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { createOrganizationSchema } from "@/features/organizations/schemas/createOrganizationSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { CreateOrganizationOutputSchema } from "@/features/organizations/schemas/createOrganizationSchema";

/**
 * Creates an organization with the signed-in user as its owner. Rust answers 201 with an empty body.
 * `mutate({ name, currency, timeZone })` with the raw name: the schema trims and checks it. The currency and the time
 * zone can't be changed later.
 */
export const createOrganization = appMutationOptions({
    mutationFn: ({ name, currency, timeZone }: CreateOrganizationOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.organizations.createOrganization, {
            method: "POST",
            body: { name, currency, timeZone },
        }).match(() => undefined, throwAppError()),
    schema: createOrganizationSchema,
    invalidates: () => organizationsQueryKeys.myOrganizations(),
});
