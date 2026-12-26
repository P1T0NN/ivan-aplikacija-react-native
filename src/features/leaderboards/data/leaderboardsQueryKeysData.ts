// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// TYPES
import type { FetchLeaderboardInput } from "@/features/leaderboards/types/leaderboardsTypes";

// Every leaderboards query key.
export const leaderboardsQueryKeys = {
    // One team's leaderboard: every month and page. Under team(id), so it's refreshed with the team, and when a sale is
    // recorded or deleted (that refreshes the whole organization).
    teamLeaderboard: (organizationId: string, teamId: string) =>
        [...teamsQueryKeys.team(organizationId, teamId), "leaderboard"] as const,

    // One page of it, for one month (fetchTeamLeaderboardQuery).
    teamLeaderboardPage: (
        organizationId: string,
        teamId: string,
        { page, filters }: FetchLeaderboardInput,
    ) =>
        [...leaderboardsQueryKeys.teamLeaderboard(organizationId, teamId), { page, filters }] as const,

    // The organization's leaderboard, which ranks its teams: every month and page. Under organization(id), so it's
    // refreshed with the organization, and when a sale is recorded or deleted.
    organizationLeaderboard: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "leaderboard"] as const,

    // One page of it, for one month (fetchOrganizationLeaderboardQuery).
    organizationLeaderboardPage: (organizationId: string, { page, filters }: FetchLeaderboardInput) =>
        [...leaderboardsQueryKeys.organizationLeaderboard(organizationId), { page, filters }] as const,

    // The prizes the signed-in user won and hasn't seen yet, in all their organizations (fetchMyUnseenAwardsQuery).
    myUnseenAwards: () => ["leaderboards", "my-unseen-awards"] as const,
};
