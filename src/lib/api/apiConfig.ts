/**
 * Every Rust API path in one place. Call them through `rustApiFetch`,
 * never as hardcoded strings:
 *
 *   rustApiFetch<MyOrganization[]>(RUST_API_ROUTE_PATHS.organizations.fetchMyOrganizations);
 */
export const RUST_API_ROUTE_PATHS = {
    emails: {
        // Server-to-server: needs RUST_API_SECRET, so only the Better Auth server can call it.
        // POST { email, code, expiresInMinutes, locale? }: the sign-in code email. Called by the Better Auth server
        // (emailOTP plugin), 204.
        sendSignInCode: "/internal/emails/sign-in-code",
    },
    user: {
        // POST { locale? }: emails the signed-in user a 6-digit code to confirm deleting their account (a new one
        // replaces the last). 204. 409 if they still own an organization, 429 when asked too often.
        requestAccountDeletionCode: "/me/account-deletion/code",
        // DELETE { code }: deletes the signed-in user's account and everything that belongs to it. 204. 422 if the code
        // is wrong, expired or was tried too often, 409 if they own an organization, 429 when tried too often.
        deleteUserAccount: "/me",
    },
    organizations: {
        // GET ?page=N (required): one page of the organizations the signed-in user belongs to, with their role
        // in each. Signed-in users only.
        fetchMyOrganizations: "/organizations",
        // GET: one organization and the signed-in user's role in it. 404 if they're not a member, or it's archived.
        fetchOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}`,
        // PATCH { name }: renames the organization (the slug never changes). 204. 404 if the user isn't a member or
        // it's archived, 403 without edit_organization, 422 if the name breaks the naming rules.
        updateOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}`,
        // DELETE: the owner archives the organization; they can restore it for 30 days, then it's deleted for good.
        // 204. 404 if the user isn't a member or it's already archived, 403 if they aren't the owner.
        archiveOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}`,
        // POST, no body: the owner restores an archived organization. 204. 404 if the user isn't its owner, 409 if
        // it isn't archived or its restore period has ended.
        restoreOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/restore`,
        // GET: the organization's current join code, { joinCode }. 404 if the user isn't a member, 403 without
        // edit_organization.
        fetchOrganizationJoinCode: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-code`,
        // POST, no body: a new join code, { joinCode }; the old one stops working. 404 if the user isn't a member,
        // 403 without edit_organization.
        regenerateOrganizationJoinCode: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-code/regenerate`,
        // GET ?page=N (required): one page of the organization's members, sorted by name. 404 if the user isn't a
        // member, 403 if their role can't view members (no view_members permission).
        fetchOrganizationMembers: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members`,
        // GET: one member of the organization (same fields as one item of the members list). 404 if that user isn't
        // a member (or the signed-in user isn't), 403 if their role can't view members.
        fetchOrganizationMember: (organizationId: string, userId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(userId)}`,
        // PATCH { roleId }: moves a member to another role. 404 if the member or role is gone, 403 without
        // change_member_roles, 409 if it involves the owner role (only an ownership transfer changes the owner).
        updateOrganizationMemberRole: (organizationId: string, userId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(userId)}`,
        // DELETE: removes a member. 404 if they're gone, 403 without remove_members, 409 for the owner.
        removeOrganizationMember: (organizationId: string, userId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/members/${encodeURIComponent(userId)}`,
        // POST { userId }: the owner hands ownership to that member and gets the default role. 403 if not the owner,
        // 404 if the member is gone, 409 if they pick themselves or the organization changed meanwhile.
        transferOrganizationOwnership: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/transfer-ownership`,
        // POST, no body: the signed-in user leaves. 204. 404 if they're not a member, 409 for the owner.
        leaveOrganization: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/leave`,
        // GET ?page=N (required): one page of the organization's roles, owner first, then default, then by name.
        // Any member may call it.
        fetchOrganizationRoles: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles`,
        // GET: every role of the organization in one response ({ roles }), same order as the paginated list, for
        // pickers such as "Change role". Any member may call it; 404 if the user isn't a member.
        fetchAllOrganizationRoles: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles/all`,
        // GET: one role with its permissions (the owner role's list is empty: it has every permission). Any member
        // may call it. 404 if the user isn't a member or the role isn't this organization's.
        fetchOrganizationRole: (organizationId: string, roleId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles/${encodeURIComponent(roleId)}`,
        // POST { name, permissions }: creates a custom role, 201 with { roleId }. 404 if the user isn't a member,
        // 403 without manage_roles, 409 if the name is taken (ignoring case), 422 if it isn't 1 to 50 characters.
        createOrganizationRole: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles`,
        // PATCH { name?, permissions? }: renames and/or replaces the whole permission list, 204. 404 if the user isn't
        // a member or the role is gone, 403 without manage_roles, 409 for the owner role or a taken name.
        updateOrganizationRole: (organizationId: string, roleId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles/${encodeURIComponent(roleId)}`,
        // DELETE: deletes a custom role, 204. 404 if the user isn't a member or the role is gone, 403 without
        // manage_roles, 409 for the owner or default role, or while members still have it.
        deleteOrganizationRole: (organizationId: string, roleId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/roles/${encodeURIComponent(roleId)}`,
        // GET ?page=N (required): one page of the organization's pending join requests, oldest first. 404 if the
        // user isn't a member, 403 without manage_join_requests.
        fetchOrganizationJoinRequests: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-requests`,
        // POST, no body: the person who asked joins with the default role. 204. 404 if the request is gone, 403
        // without manage_join_requests, 409 if it was already answered or the person is already a member.
        acceptOrganizationJoinRequest: (organizationId: string, joinRequestId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-requests/${encodeURIComponent(joinRequestId)}/accept`,
        // POST, no body: marks the request declined. 204. 404 if it's gone, 403 without manage_join_requests, 409 if
        // it was already answered.
        declineOrganizationJoinRequest: (organizationId: string, joinRequestId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/join-requests/${encodeURIComponent(joinRequestId)}/decline`,
        // GET ?page=N (required): one page of the organization's open invitations (not accepted; expired ones
        // included and marked), newest first. 404 if the user isn't a member, 403 without invite_members.
        fetchOrganizationInvitations: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/invitations`,
        // POST { email, locale }: invites an email; Rust sends the invitation email in that language. 202, empty
        // body, whether or not the email has an account. 404 if the user isn't a member, 403 without invite_members,
        // 409 if a member already uses that email.
        createOrganizationInvitation: (organizationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/invitations`,
        // DELETE: cancels an open invitation; it can no longer be accepted. 204. 404 if it's gone, 403 without
        // invite_members, 409 if it was already accepted.
        revokeOrganizationInvitation: (organizationId: string, invitationId: string) =>
            `/organizations/${encodeURIComponent(organizationId)}/invitations/${encodeURIComponent(invitationId)}`,
        // POST { name }: creates an organization with the signed-in user as its owner. 201, empty body.
        createOrganization: "/organizations",
        // POST { joinCode }: asks to join the organization with this code; its owner accepts or declines.
        // 201, empty body. 404 if no organization has the code, 409 if already a member or already asked.
        joinOrganization: "/organizations/join",
        // GET ?page=N (required): one page of invitations sent to the signed-in user's email that they can still
        // accept, newest first.
        fetchMyOrganizationInvitations: "/me/invitations",
        // GET: every organization the signed-in user owns, archived ones included, no paging ({ organizations }).
        // An empty list means they can delete their account; otherwise they must transfer or delete these first.
        fetchMyOwnedOrganizations: "/me/owned-organizations",
        // GET ?page=N (required): one page of the signed-in user's own join requests (pending, accepted and
        // declined), newest first.
        fetchMyOrganizationJoinRequests: "/me/join-requests",
        // POST, no body: joins the organization. 200 { organizationId }. 404 if the invitation or organization is
        // gone, 409 if it was already accepted, has expired, or the user is already a member.
        acceptMyOrganizationInvitation: (invitationId: string) =>
            `/me/invitations/${encodeURIComponent(invitationId)}/accept`,
        // POST, no body: deletes the invitation. 204. 404 if it's gone, 409 if it was already accepted.
        declineMyOrganizationInvitation: (invitationId: string) =>
            `/me/invitations/${encodeURIComponent(invitationId)}/decline`,
        // POST, no body: deletes one of the user's pending join requests. 204. 404 if it's gone, 409 if the
        // owner already accepted or declined it.
        cancelMyOrganizationJoinRequest: (joinRequestId: string) =>
            `/me/join-requests/${encodeURIComponent(joinRequestId)}/cancel`,
    },
} as const;

/** Our own Expo API routes (`src/app/api/`), relative to EXPO_PUBLIC_BETTER_AUTH_URL. */
// None yet besides Better Auth's own (/api/auth/*, which its client calls). Add each new route here first.
export const EXPO_API_ROUTE_PATHS = {} as const;
