// CONFIG
import { LEADERBOARD_PRIZE_PLACE } from "@/features/leaderboards/config";

// TYPES
import type { LeaderboardReward } from "@/features/leaderboards/types/leaderboardsTypes";

// The prize for first place, or null when there is none.
export function getLeaderboardPrize(rewards: LeaderboardReward[]) {
    return rewards.find((reward) => reward.place === LEADERBOARD_PRIZE_PLACE)?.prize ?? null;
}
