/**
 * Every Rust API path in one place. Call them through `rustApiFetch`,
 * never as hardcoded strings:
 *
 *   rustApiFetch<MyOrganization[]>(RUST_API_ROUTE_PATHS.organizations.fetchMyOrganizations);
 *
 * Only the method is noted here. What an endpoint does, who may call it and its error codes are explained in the
 * mutation or query with the same name.
 */
export const RUST_API_ROUTE_PATHS = {
    emails: {
        // Server-to-server: needs RUST_API_SECRET, so only the Better Auth server can call it.
        // POST
        sendSignInCode: "/internal/emails/sign-in-code",
    },
    user: {
        // POST
        requestAccountDeletionCode: "/me/account-deletion/code",
        // DELETE
        deleteUserAccount: "/me",
    },
    organizations: {
        // GET
        fetchMyOrganizations: "/organizations",
        // GET
        fetchOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}`,
        // PATCH
        updateOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}`,
        // DELETE
        archiveOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}`,
        // POST
        restoreOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/restore`,
        // GET
        fetchOrganizationJoinCode: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-code`,
        // POST
        regenerateOrganizationJoinCode: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-code/regenerate`,
        // GET
        fetchOrganizationMembers: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members`,
        // GET
        fetchOrganizationMember: (organizationId: string, userId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(userId)}`,
        // PATCH
        updateOrganizationMemberRole: (organizationId: string, userId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(userId)}`,
        // DELETE
        removeOrganizationMember: (organizationId: string, userId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(userId)}`,
        // POST
        transferOrganizationOwnership: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/transfer-ownership`,
        // POST
        leaveOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/leave`,
        // GET
        fetchOrganizationRoles: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles`,
        // GET
        fetchAllOrganizationRoles: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles/all`,
        // GET
        fetchOrganizationRole: (organizationId: string, roleId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles/${encodeURIComponent(roleId)}`,
        // POST
        createOrganizationRole: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles`,
        // PATCH
        updateOrganizationRole: (organizationId: string, roleId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles/${encodeURIComponent(roleId)}`,
        // DELETE
        deleteOrganizationRole: (organizationId: string, roleId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles/${encodeURIComponent(roleId)}`,
        // GET
        fetchOrganizationJoinRequests: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-requests`,
        // POST
        acceptOrganizationJoinRequest: (organizationId: string, joinRequestId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-requests/${encodeURIComponent(joinRequestId)}/accept`,
        // POST
        declineOrganizationJoinRequest: (organizationId: string, joinRequestId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-requests/${encodeURIComponent(joinRequestId)}/decline`,
        // GET
        fetchOrganizationInvitations: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/invitations`,
        // POST
        createOrganizationInvitation: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/invitations`,
        // DELETE
        revokeOrganizationInvitation: (organizationId: string, invitationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/invitations/${encodeURIComponent(invitationId)}`,
        // POST
        createOrganization: "/organizations",
        // POST
        joinOrganization: "/organizations/join",
        // GET
        fetchMyOrganizationInvitations: "/me/invitations",
        // GET
        fetchMyOwnedOrganizations: "/me/owned-organizations",
        // GET
        fetchMyOrganizationJoinRequests: "/me/join-requests",
        // POST
        acceptMyOrganizationInvitation: (invitationId: string) =>
            `/me/invitations/${encodeURIComponent(invitationId)}/accept`,
        // POST
        declineMyOrganizationInvitation: (invitationId: string) =>
            `/me/invitations/${encodeURIComponent(invitationId)}/decline`,
        // POST
        cancelMyOrganizationJoinRequest: (joinRequestId: string) =>
            `/me/join-requests/${encodeURIComponent(joinRequestId)}/cancel`,
    },
    subscriptions: {
        // GET
        fetchOrganizationSubscription: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/subscription`,
        // POST
        createCheckoutSession: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/subscription/checkout`,
        // POST
        createBillingPortalSession: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/subscription/portal`,
    },
    sales: {
        // GET
        fetchMySaleOrganizations: "/me/sale-organizations",
        // POST
        recordSale: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sales`,
        // DELETE
        deleteSale: (organizationId: string, saleId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sales/${encodeURIComponent(saleId)}`,
        // GET
        fetchSalesForOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sales`,
        // GET
        fetchDailySalesTotals: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sales/daily-totals`,
        // GET
        fetchSalesForMember: (organizationId: string, userId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(userId)}/sales`,
        // GET
        fetchSalesForTeam: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/sales`,
        // GET
        fetchSaleFields: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sale-fields`,
        // POST
        createSaleField: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sale-fields`,
        // PATCH
        updateSaleField: (organizationId: string, fieldId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sale-fields/${encodeURIComponent(fieldId)}`,
        // DELETE
        deleteSaleField: (organizationId: string, fieldId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sale-fields/${encodeURIComponent(fieldId)}`,
        // PUT
        reorderSaleFields: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/sale-fields/order`,
    },
    teams: {
        // GET
        fetchMyLedTeams: "/me/led-teams",
        // GET
        fetchOrganizationTeams: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams`,
        // POST
        createTeam: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams`,
        // GET
        fetchTeam: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}`,
        // PATCH
        updateTeam: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}`,
        // DELETE
        deleteTeam: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}`,
        // POST
        leaveTeam: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/leave`,
        // GET
        fetchTeamMembers: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/members`,
        // GET
        fetchMembersNotInTeam: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/members-not-in-team`,
        // POST
        addTeamMember: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/members`,
        // DELETE
        removeTeamMember: (organizationId: string, teamId: string, userId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/members/${encodeURIComponent(userId)}`,
        // POST
        transferTeamLead: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/transfer-lead`,
    },
    leaderboards: {
        // GET
        fetchTeamLeaderboard: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/leaderboard`,
        // PATCH
        updateLeaderboard: (organizationId: string, teamId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/teams/${encodeURIComponent(teamId)}/leaderboard`,
        // GET
        fetchOrganizationLeaderboard: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/leaderboard`,
        // PATCH
        updateOrganizationLeaderboard: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/leaderboard`,
        // GET
        fetchMyUnseenAwards: "/me/leaderboard-awards/unseen",
        // POST
        markMyAwardsSeen: "/me/leaderboard-awards/seen",
    },
} as const;
