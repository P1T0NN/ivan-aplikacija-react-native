// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// SCHEMAS
import { updateSaleFieldSchema } from "@/features/sales/schemas/updateSaleFieldSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { UpdateSaleFieldOutputSchema } from "@/features/sales/schemas/updateSaleFieldSchema";

/**
 * Changes a custom field's name, type or whether it's optional. Needs edit_organization. Sales already recorded keep the
 * name and answer they were saved with. `mutate({ organizationId, fieldId, ...form.changes })`: only what changed is sent.
 * Rust answers 204; 403 without the permission, 404 if the field was deleted (or the user isn't a member), 409 if another
 * field has that name (ignoring case), 422 if the name isn't 1 to 40 characters (the schema catches that first).
 */
export const updateSaleField = appMutationOptions({
    mutationFn: ({ organizationId, fieldId, name, type, isOptional }: UpdateSaleFieldOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.sales.updateSaleField(organizationId, fieldId), {
            method: "PATCH",
            body: { name, type, isOptional },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Sales.FIELD_NOT_FOUND",
                409: "ErrorMessages.Sales.FIELD_NAME_TAKEN",
            }),
        ),
    schema: updateSaleFieldSchema,
    invalidates: ({ organizationId }) => salesQueryKeys.saleFields(organizationId),
});
