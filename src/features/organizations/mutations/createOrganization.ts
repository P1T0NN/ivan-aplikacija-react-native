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
import type { CreateOrganizationResponse } from "@/features/organizations/types/organizationsTypes";

/**
 * Creates an organization with the signed-in user as its owner. Rust answers 201 with its id,
 * whether it has to be paid for before anyone can open it, and when its free trial ends if it got one.
 * `mutate({ name, currency, timeZone })` with the raw name: the schema trims and checks it. The currency and the time
 * zone can't be changed later.
 */
export const createOrganization = appMutationOptions({
    mutationFn: ({ name, currency, timeZone }: CreateOrganizationOutputSchema) =>
        rustApiFetch<CreateOrganizationResponse>(RUST_API_ROUTE_PATHS.organizations.createOrganization, {
            method: "POST",
            body: { name, currency, timeZone },
        }).match((createOrganizationResponse) => createOrganizationResponse, throwAppError()),
    schema: createOrganizationSchema,
    invalidates: () => organizationsQueryKeys.myOrganizations(),
});
