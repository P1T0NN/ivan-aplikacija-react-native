// TYPES
import type { LeaderboardContender } from "@/features/leaderboards/types/leaderboardsTypes";

// Best first, with their ranks. Like Rust ranks a real leaderboard: the same score is the same rank, and the next one is
// skipped (1, 1, 3). Among those who are tied the user's own comes first, so catching up with someone shows.
export function rankContenders(contenders: LeaderboardContender[]) {
    return contenders
        .map((contender) => ({
            ...contender,
            rank: contenders.filter((other) => other.score > contender.score).length + 1,
        }))
        .sort((a, b) => b.score - a.score || Number(b.isYours) - Number(a.isYours));
}
