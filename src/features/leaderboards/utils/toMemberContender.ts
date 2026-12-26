// TYPES
import type { LeaderboardContender, LeaderboardStanding } from "@/features/leaderboards/types/leaderboardsTypes";

// A member on a team's leaderboard, in the shape both leaderboards are shown in.
export function toMemberContender({ userId, name, image, rank, score, isYou }: LeaderboardStanding): LeaderboardContender {
    return { type: "member", id: userId, name, image, rank, score, isYours: isYou };
}
