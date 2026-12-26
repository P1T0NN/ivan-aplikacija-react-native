// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { getLeaderboardSearchParams } from "@/features/leaderboards/utils/getLeaderboardSearchParams";
import { toMemberContender } from "@/features/leaderboards/utils/toMemberContender";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type {
    FetchLeaderboardInput,
    FetchTeamLeaderboardResponse,
    LeaderboardPageResult,
} from "@/features/leaderboards/types/leaderboardsTypes";

/**
 * One page of a team's ranking for one month, best first, with the user's own place whichever page it is, who won the
 * month if it's over, and whether they may edit the leaderboard; the page size is set by Rust. For everyone who may see the team: its members, and roles with view_all_teams (the owner always has it).
 * Rust answers 404 to anyone else, or if the team is gone.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchTeamLeaderboardQuery(
    organizationId: string,
    teamId: string,
    input: FetchLeaderboardInput,
): Promise<LeaderboardPageResult> {
    const searchParams = getLeaderboardSearchParams(input);

    return rustApiFetch<FetchTeamLeaderboardResponse>(
        `${RUST_API_ROUTE_PATHS.leaderboards.fetchTeamLeaderboard(organizationId, teamId)}?${searchParams}`,
    ).match(
        (leaderboardResponse) => ({
            ...toOffsetPaginatedResult(
                leaderboardResponse.standings.map(toMemberContender),
                input.page,
                leaderboardResponse,
            ),
            leaderboard: leaderboardResponse.leaderboard,
            yourContenders: leaderboardResponse.you ? [toMemberContender(leaderboardResponse.you)] : [],
            winners: leaderboardResponse.winners,
            canEditLeaderboard: leaderboardResponse.canEditLeaderboard,
        }),
        throwAppError({
            404: "ErrorMessages.Teams.TEAM_NOT_FOUND",
        }),
    );
}
