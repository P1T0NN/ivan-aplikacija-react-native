// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";
import { getSalesSearchParams } from "@/features/sales/utils/getSalesSearchParams";

// TYPES
import type {
    FetchSalesForMemberInput,
    FetchSalesForMemberResponse,
    MemberSalesPageResult,
} from "@/features/sales/types/salesTypes";

/**
 * One page of the sales a member recorded in this organization; the page size is set by Rust, which also filters and
 * sorts. `totalItems` and `totalAmount` cover every sale that matches the filters; `teams` and `memberName` ignore them.
 * Rust answers 422 to more than 366 days, which the calendar doesn't let anyone pick.
 * Everyone may read their own; someone else's needs view_member_sales (the owner always has it), which Rust also sends
 * as `canViewSales` with the member. Otherwise it answers 403; 404 if either of them isn't a member (anymore).
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchSalesForMemberQuery(
    organizationId: string,
    userId: string,
    { page, filters, sort }: FetchSalesForMemberInput,
): Promise<MemberSalesPageResult> {
    const searchParams = getSalesSearchParams({ page, period: filters.period, sort });

    if (filters.teamId !== null) searchParams.set("teamId", filters.teamId);

    return rustApiFetch<FetchSalesForMemberResponse>(
        `${RUST_API_ROUTE_PATHS.sales.fetchSalesForMember(organizationId, userId)}?${searchParams}`,
    ).match(
        (salesResponse) => ({
            ...toOffsetPaginatedResult(salesResponse.sales, page, salesResponse),
            filters,
            memberName: salesResponse.memberName,
            totalAmount: salesResponse.totalAmount,
            previousTotal: salesResponse.previousTotal,
            previousTotalAmount: salesResponse.previousTotalAmount,
            teams: salesResponse.teams,
        }),
        throwAppError({
            403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
            404: "ErrorMessages.Organizations.MEMBER_NOT_FOUND",
        }),
    );
}
