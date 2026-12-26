// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type DeleteSaleInput = {
    organizationId: string;
    saleId: string;
};

/**
 * Deletes a sale for good. Everyone may delete their own; someone else's needs delete_member_sales (the owner always has
 * it). Rust says which with each sale, as `canDelete`.
 * Rust answers 204; 403 if it isn't allowed (anymore), 404 if it's already gone (or the user isn't a member).
 */
export const deleteSale = appMutationOptions({
    mutationFn: ({ organizationId, saleId }: DeleteSaleInput) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.sales.deleteSale(organizationId, saleId), {
            method: "DELETE",
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Sales.SALE_NOT_FOUND",
            }),
        ),
    // The whole organization: the same sale counts in its own, its team's and its seller's lists and cards, which can all
    // be open under each other.
    invalidates: ({ organizationId }) => organizationsQueryKeys.organization(organizationId),
});
