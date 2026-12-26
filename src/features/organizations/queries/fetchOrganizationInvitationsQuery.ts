// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type {
    FetchOrganizationInvitationsResponse,
    OrganizationInvitation,
} from "@/features/organizations/types/organizationsTypes";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

/**
 * One page of the organization's open invitations: not accepted yet, expired ones included (`isExpired`). Newest
 * first; the page size is set by Rust. Rust answers 404 if the user isn't a member, 403 without invite_members.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationInvitationsQuery(
    organizationId: string,
    page: number,
): Promise<OffsetPaginatedResult<OrganizationInvitation>> {
    const searchParams = new URLSearchParams({ page: String(page) });

    return rustApiFetch<FetchOrganizationInvitationsResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchOrganizationInvitations(organizationId)}?${searchParams}`,
    ).match(
        (invitationsResponse) => toOffsetPaginatedResult(invitationsResponse.invitations, page, invitationsResponse),
        throwAppError(),
    );
}
