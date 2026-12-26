// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";
import { getSalesSearchParams } from "@/features/sales/utils/getSalesSearchParams";

// TYPES
import type {
    FetchSalesForTeamInput,
    FetchSalesForTeamResponse,
    TeamSalesPageResult,
} from "@/features/sales/types/salesTypes";

/**
 * One page of the sales recorded for a team, also by people who left it since; the page size is set by Rust, which also
 * filters and sorts. `totalItems` and `totalAmount` cover every sale of the period; `teamName` ignores it.
 * For the team's lead and roles with view_member_sales (the owner always has it), which Rust also sends as `canViewSales`
 * with the team. Otherwise it answers 403; 404 if the team is gone or the user may not see it, 422 to more than 366 days,
 * which the calendar doesn't let anyone pick.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchSalesForTeamQuery(
    organizationId: string,
    teamId: string,
    { page, filters, sort }: FetchSalesForTeamInput,
): Promise<TeamSalesPageResult> {
    const searchParams = getSalesSearchParams({ page, period: filters.period, sort });

    return rustApiFetch<FetchSalesForTeamResponse>(
        `${RUST_API_ROUTE_PATHS.sales.fetchSalesForTeam(organizationId, teamId)}?${searchParams}`,
    ).match(
        (salesResponse) => ({
            ...toOffsetPaginatedResult(salesResponse.sales, page, salesResponse),
            filters,
            teamName: salesResponse.teamName,
            totalAmount: salesResponse.totalAmount,
            previousTotal: salesResponse.previousTotal,
            previousTotalAmount: salesResponse.previousTotalAmount,
        }),
        throwAppError({
            403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
            404: "ErrorMessages.Teams.TEAM_NOT_FOUND",
        }),
    );
}
