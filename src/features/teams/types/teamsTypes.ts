// TYPES
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

// One team in GET /organizations/{organizationId}/teams (Rust's TeamListItem). Dates arrive as ISO 8601 strings.
export type Team = {
    id: string;
    name: string;
    // null when the team has none.
    description: string | null;
    createdAt: string;
    // Every team always has a lead, who is also one of its members.
    leadId: string;
    leadName: string;
    // Profile picture URL, null when they have none (initials are shown instead).
    leadImage: string | null;
    // Everyone in the team, the lead included.
    memberCount: number;
    // The signed-in user is in the team. The organization's owner may not be.
    isMember: boolean;
};

// The body of GET /organizations/{organizationId}/teams/{teamId}: the team, plus what the signed-in user may do in it.
export type TeamDetails = Team & {
    // The signed-in user is the team's lead or the organization's owner, so they may edit it, add and remove members and
    // transfer the lead. Rust decides, so the app never works it out itself.
    canManageTeam: boolean;
    // The signed-in user is in the team and doesn't lead it. False with `isMember` true: they're its lead.
    canLeaveTeam: boolean;
    // The signed-in user may see the team's sales: they lead it, or their role has view_member_sales.
    canViewSales: boolean;
};

// The body of GET /organizations/{organizationId}/teams?page=N, as Rust sends it (FetchOrganizationTeamsResponse).
// fetchOrganizationTeamsQuery turns it into an OffsetPaginatedResult.
export type FetchOrganizationTeamsResponse = {
    teams: Team[];
    // Every team of the organization, across all pages.
    total: number;
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
};

// The body of POST /organizations/{organizationId}/teams: the new team's id.
export type CreateTeamResponse = {
    teamId: string;
};

// One member in GET /organizations/{organizationId}/teams/{teamId}/members (Rust's TeamMemberListItem). No email:
// seeing those needs view_members, which people who may see this list can be without.
export type TeamMember = {
    userId: string;
    name: string;
    // Profile picture URL, null when they have none (initials are shown instead).
    image: string | null;
    isLead: boolean;
    // When they joined the team, not the organization.
    joinedAt: string;
};

// The body of GET /organizations/{organizationId}/teams/{teamId}/members?page=N. fetchTeamMembersQuery turns it into a
// TeamMembersPageResult.
export type FetchTeamMembersResponse = {
    members: TeamMember[];
    // Everyone in the team matching the search, across all pages, the lead included.
    total: number;
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
    // The signed-in user is the team's lead or the organization's owner, so they may add and remove members and transfer
    // the lead. The same on every page.
    canManageTeam: boolean;
};

// One page of a team's members, plus whether the signed-in user may manage the team.
export type TeamMembersPageResult = OffsetPaginatedResult<TeamMember> & {
    canManageTeam: boolean;
};

// Which page of a team's members to fetch, and the name search (fetchTeamMembersQuery).
export type FetchTeamMembersInput = {
    page: number;
    search: string;
};

// Which page of the members who aren't in a team to fetch (fetchMembersNotInTeamQuery).
export type FetchMembersNotInTeamInput = {
    page: number;
    search: string;
};

// A member of the organization who isn't in the team yet (Rust's MemberNotInTeamListItem). No email: the team's lead
// may not have view_members.
export type MemberNotInTeam = {
    userId: string;
    name: string;
    // Profile picture URL, null when they have none (initials are shown instead).
    image: string | null;
};

// The body of GET /organizations/{organizationId}/teams/{teamId}/members-not-in-team?page=N&search=.
// fetchMembersNotInTeamQuery turns it into an OffsetPaginatedResult.
export type FetchMembersNotInTeamResponse = {
    members: MemberNotInTeam[];
    // Everyone matching the search, across all pages.
    total: number;
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
};

// One team the signed-in user leads, in GET /me/led-teams (Rust's LedTeam). Leading any blocks deleting the account.
export type LedTeam = {
    id: string;
    name: string;
    organizationId: string;
    organizationName: string;
};

// The body of GET /me/led-teams: every team the user leads, in all their organizations, no paging.
export type FetchMyLedTeamsResponse = {
    teams: LedTeam[];
};
