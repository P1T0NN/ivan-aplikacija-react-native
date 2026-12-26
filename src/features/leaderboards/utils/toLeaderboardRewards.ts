// CONFIG
import { LEADERBOARD_PRIZE_PLACE } from "@/features/leaderboards/config";

// TYPES
import type { LeaderboardReward } from "@/features/leaderboards/types/leaderboardsTypes";

// The prize for first place as Rust takes it, the other way around from getLeaderboardPrize. The list replaces every
// prize, so "" becomes an empty one, which removes it. undefined (not changed) stays undefined: Rust then keeps the prize.
export function toLeaderboardRewards(prize: string | undefined): LeaderboardReward[] | undefined {
    if (prize === undefined) return undefined;
    if (prize === "") return [];

    return [{ place: LEADERBOARD_PRIZE_PLACE, prize }];
}
