// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { leaderboardsQueryKeys } from "@/features/leaderboards/data/leaderboardsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

/**
 * Marks prizes as seen, so their "you won" message isn't shown again on any of the user's devices.
 * `mutate(awardIds)`: 1 to 10 ids from fetchMyUnseenAwardsQuery. Sending the same ones again is safe.
 * Rust answers 204; 429 when called too often.
 */
export const markMyAwardsSeen = appMutationOptions({
    mutationFn: (awardIds: string[]) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.leaderboards.markMyAwardsSeen, {
            method: "POST",
            body: { awardIds },
        }).match(() => undefined, throwAppError()),
    // Brings the next ones, if there were more than 10.
    invalidates: () => leaderboardsQueryKeys.myUnseenAwards(),
});
