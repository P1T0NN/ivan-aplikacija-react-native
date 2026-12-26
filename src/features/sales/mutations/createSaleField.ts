// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// SCHEMAS
import { createSaleFieldSchema } from "@/features/sales/schemas/createSaleFieldSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { CreateSaleFieldOutputSchema } from "@/features/sales/schemas/createSaleFieldSchema";

/**
 * Adds a custom field to the organization's "Record a sale", as the last one. Needs edit_organization.
 * `mutate({ organizationId, name, type, isOptional })` with the raw name: the schema trims and checks it.
 * Rust answers 201; 403 without the permission, 404 if the user isn't a member, 409 if another field has that name (ignoring
 * case) or there are 10 already, 422 if the name isn't 1 to 40 characters (the schema catches that first).
 */
export const createSaleField = appMutationOptions({
    mutationFn: ({ organizationId, name, type, isOptional }: CreateSaleFieldOutputSchema) =>
        rustApiFetch<unknown>(RUST_API_ROUTE_PATHS.sales.createSaleField(organizationId), {
            method: "POST",
            body: { name, type, isOptional },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
                409: "ErrorMessages.Sales.FIELD_NAME_TAKEN_OR_TOO_MANY",
            }),
        ),
    schema: createSaleFieldSchema,
    invalidates: ({ organizationId }) => salesQueryKeys.saleFields(organizationId),
});
