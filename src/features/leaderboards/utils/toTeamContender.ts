// TYPES
import type { LeaderboardContender, TeamStanding } from "@/features/leaderboards/types/leaderboardsTypes";

// A team on the organization's leaderboard, in the shape both leaderboards are shown in.
export function toTeamContender({ teamId, name, rank, score, isYourTeam, canOpen }: TeamStanding): LeaderboardContender {
    return { type: "team", id: teamId, name, rank, score, isYours: isYourTeam, canOpen };
}
