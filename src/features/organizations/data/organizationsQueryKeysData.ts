// TYPES
import type { FetchOrganizationMembersInput } from "@/features/organizations/types/organizationsTypes";

// Every organizations query key, nested so invalidating a parent also refreshes its children:
// organizations() hits every organizations query, myOrganizations() every page of the signed-in user's list,
// organization(id) one organization's page, myInvitations() / myJoinRequests() every page of those lists.
export const organizationsQueryKeys = {
    organizations: () => ["organizations"] as const,

    // The signed-in user's organizations, with their role in each: every page.
    myOrganizations: () => [...organizationsQueryKeys.organizations(), "mine"] as const,

    // One page of that list (fetchMyOrganizationsQuery).
    myOrganizationsPage: (page: number) =>
        [...organizationsQueryKeys.myOrganizations(), { page }] as const,

    // One organization and the user's role in it (fetchOrganizationQuery).
    organization: (organizationId: string) =>
        [...organizationsQueryKeys.organizations(), "detail", organizationId] as const,

    // One organization's members: every page. Under organization(id), so refreshing the organization refreshes them.
    organizationMembers: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "members"] as const,

    // The organization's join code (fetchOrganizationJoinCodeQuery). Under organization(id), so refreshing the
    // organization refreshes it too.
    organizationJoinCode: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "join-code"] as const,

    // One organization's roles: the picker's list, every page of the roles list and each role's page. Under
    // organization(id), so a role change (which mutations refresh through organization(id)) refreshes all of them.
    organizationRoles: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "roles"] as const,

    // Every role at once (fetchAllOrganizationRolesQuery), for the "Change role" picker.
    allOrganizationRoles: (organizationId: string) =>
        [...organizationsQueryKeys.organizationRoles(organizationId), "all"] as const,

    // One page of the roles list (fetchOrganizationRolesQuery).
    organizationRolesPage: (organizationId: string, page: number) =>
        [...organizationsQueryKeys.organizationRoles(organizationId), { page }] as const,

    // One role with its permissions (fetchOrganizationRoleQuery).
    organizationRole: (organizationId: string, roleId: string) =>
        [...organizationsQueryKeys.organizationRoles(organizationId), "detail", roleId] as const,

    // One member's page (fetchOrganizationMemberQuery). Under organizationMembers(id), so refreshing the members
    // after a change (role, removal) refreshes this page too.
    organizationMember: (organizationId: string, userId: string) =>
        [...organizationsQueryKeys.organizationMembers(organizationId), "detail", userId] as const,

    // One page of them for one search and order (fetchOrganizationMembersQuery).
    organizationMembersPage: (organizationId: string, input: FetchOrganizationMembersInput) =>
        [...organizationsQueryKeys.organizationMembers(organizationId), input] as const,

    // One organization's pending join requests: every page. Under organization(id), so refreshing the
    // organization (e.g. after accepting one) refreshes them.
    organizationJoinRequests: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "join-requests"] as const,

    // One page of them (fetchOrganizationJoinRequestsQuery).
    organizationJoinRequestsPage: (organizationId: string, page: number) =>
        [...organizationsQueryKeys.organizationJoinRequests(organizationId), { page }] as const,

    // One organization's open invitations: every page. Under organization(id), like the join requests.
    organizationInvitations: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "invitations"] as const,

    // One page of them (fetchOrganizationInvitationsQuery).
    organizationInvitationsPage: (organizationId: string, page: number) =>
        [...organizationsQueryKeys.organizationInvitations(organizationId), { page }] as const,

    // The organizations the user owns (fetchMyOwnedOrganizationsQuery), for the Delete account screen. Under
    // organizations(), so transferring or archiving one refreshes it.
    myOwnedOrganizations: () => [...organizationsQueryKeys.organizations(), "my-owned"] as const,

    // Invitations sent to the user that they can still accept: every page.
    myInvitations: () => [...organizationsQueryKeys.organizations(), "my-invitations"] as const,

    // One page of them (fetchMyOrganizationInvitationsQuery).
    myInvitationsPage: (page: number) =>
        [...organizationsQueryKeys.myInvitations(), { page }] as const,

    // The user's own join requests, pending and decided: every page.
    myJoinRequests: () => [...organizationsQueryKeys.organizations(), "my-join-requests"] as const,

    // One page of them (fetchMyOrganizationJoinRequestsQuery).
    myJoinRequestsPage: (page: number) =>
        [...organizationsQueryKeys.myJoinRequests(), { page }] as const,
};
