// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type {
    FetchTeamMembersInput,
    FetchTeamMembersResponse,
    TeamMembersPageResult,
} from "@/features/teams/types/teamsTypes";

/**
 * One page of a team's members, the lead first, then by name, without emails; the page size is set by Rust. For the
 * team's members and roles with view_all_teams; for anyone else Rust answers 404, as if there were no such team.
 * `search` keeps those whose name starts with it, ignoring upper/lowercase; blank means everyone, and then it isn't sent
 * at all. `totalItems` counts only the matching ones. Rust answers 422 for a search over 100 characters.
 * Also whether the user may manage the team (its lead or the owner), so no second request is needed for that.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchTeamMembersQuery(
    organizationId: string,
    teamId: string,
    { page, search }: FetchTeamMembersInput,
): Promise<TeamMembersPageResult> {
    const searchParams = new URLSearchParams({ page: String(page) });
    const trimmedSearch = search.trim();

    if (trimmedSearch) searchParams.set("search", trimmedSearch);

    return rustApiFetch<FetchTeamMembersResponse>(
        `${RUST_API_ROUTE_PATHS.teams.fetchTeamMembers(organizationId, teamId)}?${searchParams}`,
    ).match(
        (membersResponse) => ({
            ...toOffsetPaginatedResult(membersResponse.members, page, membersResponse),
            canManageTeam: membersResponse.canManageTeam,
        }),
        throwAppError(),
    );
}
