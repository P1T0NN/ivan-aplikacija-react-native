// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { FetchMySaleOrganizationsResponse, SaleOrganization } from "@/features/sales/types/salesTypes";

/**
 * Every organization the signed-in user can record a sale in (all of theirs, except deleted ones), by name, each with
 * its currency and the user's own teams there. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMySaleOrganizationsQuery(): Promise<SaleOrganization[]> {
    return rustApiFetch<FetchMySaleOrganizationsResponse>(
        RUST_API_ROUTE_PATHS.sales.fetchMySaleOrganizations,
    ).match((saleOrganizationsResponse) => saleOrganizationsResponse.organizations, throwAppError());
}
