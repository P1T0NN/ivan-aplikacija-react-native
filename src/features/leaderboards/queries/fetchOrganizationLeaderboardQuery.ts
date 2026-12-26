// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { getLeaderboardSearchParams } from "@/features/leaderboards/utils/getLeaderboardSearchParams";
import { toTeamContender } from "@/features/leaderboards/utils/toTeamContender";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type {
    FetchLeaderboardInput,
    FetchOrganizationLeaderboardResponse,
    LeaderboardPageResult,
} from "@/features/leaderboards/types/leaderboardsTypes";

/**
 * One page of the ranking of an organization's teams for one month, best first, with the places of the user's own teams
 * whichever page it is, who won the month if it's over, and whether they may edit the leaderboard; the page size is set
 * by Rust. For every member of the organization, also about teams they can't open. Rust answers 404 to anyone else.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationLeaderboardQuery(
    organizationId: string,
    input: FetchLeaderboardInput,
): Promise<LeaderboardPageResult> {
    const searchParams = getLeaderboardSearchParams(input);

    return rustApiFetch<FetchOrganizationLeaderboardResponse>(
        `${RUST_API_ROUTE_PATHS.leaderboards.fetchOrganizationLeaderboard(organizationId)}?${searchParams}`,
    ).match(
        (leaderboardResponse) => ({
            ...toOffsetPaginatedResult(
                leaderboardResponse.standings.map(toTeamContender),
                input.page,
                leaderboardResponse,
            ),
            leaderboard: leaderboardResponse.leaderboard,
            yourContenders: leaderboardResponse.yourTeams.map(toTeamContender),
            winners: leaderboardResponse.winners,
            canEditLeaderboard: leaderboardResponse.canEditLeaderboard,
        }),
        throwAppError({
            404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
        }),
    );
}
