// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { FetchMyUnseenAwardsResponse, LeaderboardAward } from "@/features/leaderboards/types/leaderboardsTypes";

/**
 * The prizes the signed-in user won and hasn't seen yet, in all their organizations, oldest first. At most 10: the rest
 * come after these are marked as seen (markMyAwardsSeen).
 * Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMyUnseenAwardsQuery(): Promise<LeaderboardAward[]> {
    return rustApiFetch<FetchMyUnseenAwardsResponse>(RUST_API_ROUTE_PATHS.leaderboards.fetchMyUnseenAwards).match(
        (awardsResponse) => awardsResponse.awards,
        throwAppError(),
    );
}
