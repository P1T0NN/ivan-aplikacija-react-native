// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { recordSaleSchema } from "@/features/sales/schemas/recordSaleSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { RecordSaleOutputSchema } from "@/features/sales/schemas/recordSaleSchema";

/**
 * Records a sale of the signed-in user's own, in the organization's currency. Any member may.
 * `mutate({ organizationId, teamId, amount, fields })` with everything as typed: the schema turns "12.50" into cents and
 * checks each custom field.
 * Rust answers 201 with an empty body; 404 if the user isn't a member anymore, 422 if they aren't in that team anymore,
 * or sent none although they're in one by now, or a custom field changed meanwhile (the schema already checked the rest).
 */
export const recordSale = appMutationOptions({
    mutationFn: ({ organizationId, teamId, amount, fields }: RecordSaleOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.sales.recordSale(organizationId), {
            method: "POST",
            body: { teamId, amount, fields },
        }).match(
            () => undefined,
            throwAppError({
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
                422: "ErrorMessages.Sales.TEAMS_OR_FIELDS_CHANGED",
            }),
        ),
    schema: recordSaleSchema,
    // The whole organization, like deleteSale: its Home stays open under "Record a sale", with everyone's or the user's own.
    invalidates: ({ organizationId }) => organizationsQueryKeys.organization(organizationId),
});
