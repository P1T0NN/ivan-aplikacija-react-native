// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";
import { getSalesSearchParams } from "@/features/sales/utils/getSalesSearchParams";

// TYPES
import type {
    FetchSalesForOrganizationInput,
    FetchSalesForOrganizationResponse,
    OrganizationSalesPageResult,
} from "@/features/sales/types/salesTypes";

/**
 * One page of every sale recorded in an organization, also by people who left it since; the page size is set by Rust,
 * which also filters and sorts. `totalItems` and `totalAmount` cover every sale that matches the filters; `teams` ignores
 * them.
 * For roles with view_member_sales (the owner always has it). Otherwise Rust answers 403; 404 if the user isn't a member
 * anymore, 422 to more than 366 days, which the calendar doesn't let anyone pick.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchSalesForOrganizationQuery(
    organizationId: string,
    { page, filters, sort }: FetchSalesForOrganizationInput,
): Promise<OrganizationSalesPageResult> {
    const searchParams = getSalesSearchParams({ page, period: filters.period, sort });

    if (filters.teamId !== null) searchParams.set("teamId", filters.teamId);

    return rustApiFetch<FetchSalesForOrganizationResponse>(
        `${RUST_API_ROUTE_PATHS.sales.fetchSalesForOrganization(organizationId)}?${searchParams}`,
    ).match(
        (salesResponse) => ({
            ...toOffsetPaginatedResult(salesResponse.sales, page, salesResponse),
            filters,
            totalAmount: salesResponse.totalAmount,
            previousTotal: salesResponse.previousTotal,
            previousTotalAmount: salesResponse.previousTotalAmount,
            teams: salesResponse.teams,
        }),
        throwAppError({
            403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
            404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
        }),
    );
}
