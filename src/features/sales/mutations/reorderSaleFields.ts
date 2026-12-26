// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type ReorderSaleFieldsInput = {
    organizationId: string;
    // Every field of the organization, the first one on top.
    fieldIds: string[];
};

/**
 * Saves a new order of the custom fields. Needs edit_organization.
 * Rust answers 204; 403 without the permission, 404 if the user isn't a member, 409 if the list isn't exactly the
 * organization's fields: someone added or deleted one meanwhile.
 */
export const reorderSaleFields = appMutationOptions({
    mutationFn: ({ organizationId, fieldIds }: ReorderSaleFieldsInput) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.sales.reorderSaleFields(organizationId), {
            method: "PUT",
            body: { fieldIds },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
                409: "ErrorMessages.Sales.FIELDS_CHANGED",
            }),
        ),
    invalidates: ({ organizationId }) => salesQueryKeys.saleFields(organizationId),
});
