// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { FetchSaleFieldsResponse, SaleField } from "@/features/sales/types/salesTypes";

/**
 * Every custom sale field of an organization, in the order they're shown on "Record a sale". For managing them, so it needs
 * edit_organization: Rust answers 403 without it, 404 if the user isn't a member. ("Record a sale" itself gets the fields
 * from fetchMySaleOrganizationsQuery.) Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchSaleFieldsQuery(organizationId: string): Promise<SaleField[]> {
    return rustApiFetch<FetchSaleFieldsResponse>(
        RUST_API_ROUTE_PATHS.sales.fetchSaleFields(organizationId),
    ).match((saleFieldsResponse) => saleFieldsResponse.fields, throwAppError());
}
