// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// TYPES
import type { FetchMembersNotInTeamInput, FetchTeamMembersInput } from "@/features/teams/types/teamsTypes";

// Every teams query key. One organization's teams are nested under organization(id), so refreshing an organization
// refreshes its teams too.
export const teamsQueryKeys = {
    // The teams the user leads, in all their organizations (fetchMyLedTeamsQuery), for the Delete account screen. Not
    // under one organization, so a mutation that changes who leads what refreshes organizations().
    myLedTeams: () => [...organizationsQueryKeys.organizations(), "my-led-teams"] as const,

    // One organization's teams: every page.
    organizationTeams: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "teams"] as const,

    // One page of them (fetchOrganizationTeamsQuery).
    organizationTeamsPage: (organizationId: string, page: number) =>
        [...teamsQueryKeys.organizationTeams(organizationId), { page }] as const,

    // One team (fetchTeamQuery). Under organizationTeams(id), so refreshing the teams refreshes it too.
    team: (organizationId: string, teamId: string) =>
        [...teamsQueryKeys.organizationTeams(organizationId), "detail", teamId] as const,

    // One team's members: every page. Under team(id), so refreshing the team refreshes them.
    teamMembers: (organizationId: string, teamId: string) =>
        [...teamsQueryKeys.team(organizationId, teamId), "members"] as const,

    // One page of them, for one search (fetchTeamMembersQuery).
    teamMembersPage: (
        organizationId: string,
        teamId: string,
        { page, search }: FetchTeamMembersInput,
    ) =>
        [
            ...teamsQueryKeys.teamMembers(organizationId, teamId),
            // Trimmed like the request, so "og" and "og " share one cached page.
            { page, search: search.trim() },
        ] as const,

    // The organization's members who aren't in the team: every page and search. Under team(id) too.
    membersNotInTeam: (organizationId: string, teamId: string) =>
        [...teamsQueryKeys.team(organizationId, teamId), "membersNotInTeam"] as const,

    // One page of them, for one search (fetchMembersNotInTeamQuery).
    membersNotInTeamPage: (
        organizationId: string,
        teamId: string,
        { page, search }: FetchMembersNotInTeamInput,
    ) =>
        [
            ...teamsQueryKeys.membersNotInTeam(organizationId, teamId),
            // Trimmed like the request, so "og" and "og " share one cached page.
            { page, search: search.trim() },
        ] as const,
};
