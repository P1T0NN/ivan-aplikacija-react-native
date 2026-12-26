// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type {
    FetchOrganizationMembersInput,
    FetchOrganizationMembersResponse,
    OrganizationMembersPageResult,
} from "@/features/organizations/types/organizationsTypes";

/**
 * One page of an organization's members. Rust does the searching and sorting:
 * - `search` keeps members whose name or email starts with it, ignoring upper/lowercase. Blank means everyone, and
 *   then it isn't sent at all. `totalItems` counts only the matching members.
 * - `sort` is name (A to Z), newest, oldest, or role (owner first).
 * Also whether the organization has pending join requests or open invitations, each only true when the user's role
 * may manage them (manage_join_requests, invite_members).
 * Rust answers 404 if the user isn't a member, 403 if their role can't view members, 422 for a search over 100
 * characters. Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationMembersQuery(
    organizationId: string,
    { page, search, sort }: FetchOrganizationMembersInput,
): Promise<OrganizationMembersPageResult> {
    const searchParams = new URLSearchParams({ page: String(page), sort });
    const trimmedSearch = search.trim();

    if (trimmedSearch) searchParams.set("search", trimmedSearch);

    return rustApiFetch<FetchOrganizationMembersResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchOrganizationMembers(organizationId)}?${searchParams}`,
    ).match(
        (membersResponse) => ({
            ...toOffsetPaginatedResult(membersResponse.members, page, membersResponse),
            hasPendingJoinRequests: membersResponse.hasPendingJoinRequests,
            hasPendingInvitations: membersResponse.hasPendingInvitations,
        }),
        throwAppError(),
    );
}
