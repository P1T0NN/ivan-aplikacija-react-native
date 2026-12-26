// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type DeleteSaleFieldInput = {
    organizationId: string;
    fieldId: string;
};

/**
 * Deletes a custom field. Needs edit_organization. Sales already recorded keep their answers to it.
 * Rust answers 204; 403 without the permission, 404 if it's already gone (or the user isn't a member).
 */
export const deleteSaleField = appMutationOptions({
    mutationFn: ({ organizationId, fieldId }: DeleteSaleFieldInput) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.sales.deleteSaleField(organizationId, fieldId), {
            method: "DELETE",
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Sales.FIELD_NOT_FOUND",
            }),
        ),
    invalidates: ({ organizationId }) => salesQueryKeys.saleFields(organizationId),
});
