// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// TYPES
import type {
    FetchOrganizationJoinRequestsResponse,
    OrganizationJoinRequest,
} from "@/features/organizations/types/organizationsTypes";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

/**
 * One page of the organization's pending join requests (people who asked to join with the join code), oldest
 * first; the page size is set by Rust. Rust answers 404 if the user isn't a member, 403 without
 * manage_join_requests. Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on
 * failure.
 */
export function fetchOrganizationJoinRequestsQuery(
    organizationId: string,
    page: number,
): Promise<OffsetPaginatedResult<OrganizationJoinRequest>> {
    const searchParams = new URLSearchParams({ page: String(page) });

    return rustApiFetch<FetchOrganizationJoinRequestsResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchOrganizationJoinRequests(organizationId)}?${searchParams}`,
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
