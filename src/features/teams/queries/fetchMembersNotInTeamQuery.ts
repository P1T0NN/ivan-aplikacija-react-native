// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type {
    FetchMembersNotInTeamInput,
    FetchMembersNotInTeamResponse,
    MemberNotInTeam,
} from "@/features/teams/types/teamsTypes";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

/**
 * One page of the organization's members who aren't in the team yet, by name, for picking who to add. `search` keeps
 * those whose name starts with it, ignoring upper/lowercase; blank means everyone, and then it isn't sent at all.
 * `totalItems` counts only the matching ones. No emails in the answer.
 * Only for the team's lead and the owner: Rust answers 403 to anyone else in the team, 404 if the team is gone or the
 * user may not see it, 422 for a search over 100 characters.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMembersNotInTeamQuery(
    organizationId: string,
    teamId: string,
    { page, search }: FetchMembersNotInTeamInput,
): Promise<OffsetPaginatedResult<MemberNotInTeam>> {
    const searchParams = new URLSearchParams({ page: String(page) });
    const trimmedSearch = search.trim();

    if (trimmedSearch) searchParams.set("search", trimmedSearch);

    return rustApiFetch<FetchMembersNotInTeamResponse>(
        `${RUST_API_ROUTE_PATHS.teams.fetchMembersNotInTeam(organizationId, teamId)}?${searchParams}`,
    ).match(
        (membersResponse) => toOffsetPaginatedResult(membersResponse.members, page, membersResponse),
        throwAppError(),
    );
}
