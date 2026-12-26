// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type {
    FetchMyOrganizationInvitationsResponse,
    MyOrganizationInvitation,
} from "@/features/organizations/types/organizationsTypes";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

/**
 * One page of the invitations sent to the signed-in user's email that they can still accept: not accepted, not
 * expired, organization not deleted, not already a member. Newest first; the page size is set by Rust.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMyOrganizationInvitationsQuery(
    page: number,
): Promise<OffsetPaginatedResult<MyOrganizationInvitation>> {
    const searchParams = new URLSearchParams({ page: String(page) });

    return rustApiFetch<FetchMyOrganizationInvitationsResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchMyOrganizationInvitations}?${searchParams}`,
    ).match(
        (invitationsResponse) => toOffsetPaginatedResult(invitationsResponse.invitations, page, invitationsResponse),
        throwAppError(),
    );
}
