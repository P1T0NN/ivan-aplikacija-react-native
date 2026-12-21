// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// TYPES
import type {
    FetchMyOrganizationJoinRequestsResponse,
    MyOrganizationJoinRequest,
} from "@/features/organizations/types/organizationsTypes";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

/**
 * One page of the signed-in user's own join requests: pending ones and decided ones (accepted, declined), each with
 * its status. Newest first; the page size is set by Rust.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMyOrganizationJoinRequestsQuery(
    page: number,
): Promise<OffsetPaginatedResult<MyOrganizationJoinRequest>> {
    const searchParams = new URLSearchParams({ page: String(page) });

    return rustApiFetch<FetchMyOrganizationJoinRequestsResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchMyOrganizationJoinRequests}?${searchParams}`,
    ).match(
        (joinRequestsResponse) => ({
            mode: "offset",
            items: joinRequestsResponse.joinRequests,
            page,
            limit: joinRequestsResponse.pageSize,
            nextPage: joinRequestsResponse.nextPage,
            totalItems: joinRequestsResponse.total,
        }),
        (error) => {
            throw error;
        },
    );
}
