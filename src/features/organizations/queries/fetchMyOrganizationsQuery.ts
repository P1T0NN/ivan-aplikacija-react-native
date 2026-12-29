// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type {
    FetchMyOrganizationsResponse,
    MyOrganizationsPageResult,
} from "@/features/organizations/types/organizationsTypes";

/**
 * One page of the organizations the signed-in user belongs to, with their role in each, sorted by name.
 * Archived organizations are included only for their owner. The page size is set by Rust.
 * Returns the shape LegendListOffset expects, plus whether the user has a pending join request or invitation,
 * and what the next organization they create gets (a free trial, or it has to be paid for).
 * Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMyOrganizationsQuery(page: number): Promise<MyOrganizationsPageResult> {
    const searchParams = new URLSearchParams({ page: String(page) });

    return rustApiFetch<FetchMyOrganizationsResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchMyOrganizations}?${searchParams}`,
    ).match(
        (myOrganizationsResponse) => ({
            ...toOffsetPaginatedResult(myOrganizationsResponse.organizations, page, myOrganizationsResponse),
            hasPendingJoinRequest: myOrganizationsResponse.hasPendingJoinRequest,
            hasPendingInvitation: myOrganizationsResponse.hasPendingInvitation,
            newOrganizationAccess: myOrganizationsResponse.newOrganizationAccess,
            trialInDays: myOrganizationsResponse.trialInDays,
        }),
        throwAppError(),
    );
}
