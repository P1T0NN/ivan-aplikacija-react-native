// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// TYPES
import type {
    FetchMyOrganizationsResponse,
    MyOrganizationsPageResult,
} from "@/features/organizations/types/organizationsTypes";

/**
 * One page of the organizations the signed-in user belongs to, with their role in each, sorted by name.
 * Archived organizations are included only for their owner. The page size is set by Rust.
 * Returns the shape LegendListOffset expects, plus whether the user has a pending join request or invitation.
 * Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMyOrganizationsQuery(page: number): Promise<MyOrganizationsPageResult> {
    const searchParams = new URLSearchParams({ page: String(page) });

    return rustApiFetch<FetchMyOrganizationsResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchMyOrganizations}?${searchParams}`,
    ).match(
        (myOrganizationsResponse) => ({
            mode: "offset",
            items: myOrganizationsResponse.organizations,
            page,
            limit: myOrganizationsResponse.pageSize,
            nextPage: myOrganizationsResponse.nextPage,
            totalItems: myOrganizationsResponse.total,
            hasPendingJoinRequest: myOrganizationsResponse.hasPendingJoinRequest,
            hasPendingInvitation: myOrganizationsResponse.hasPendingInvitation,
        }),
        (error) => {
            throw error;
        },
    );
}
