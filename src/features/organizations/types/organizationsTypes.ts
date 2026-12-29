// TYPES
import type { ORGANIZATION_CURRENCIES, ORGANIZATION_TIME_ZONES } from "@/features/organizations/config";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";
import type {
    LockReason,
    LocksAtReason,
    NewOrganizationAccess,
} from "@/features/subscriptions/types/subscriptionsTypes";

// The currency an organization records its sales in, picked when it's created.
export type OrganizationCurrency = (typeof ORGANIZATION_CURRENCIES)[number];

// The time zone an organization's months start and end in, the same for all its members, picked when it's created.
export type OrganizationTimeZone = (typeof ORGANIZATION_TIME_ZONES)[number];

// One item of GET /organizations: an organization plus the signed-in user's role in it.
// Matches the Rust server's MyOrganization. Dates arrive as ISO 8601 strings.
export type MyOrganization = {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
    roleId: string;
    roleName: string;
    isOwner: boolean;
    // Both null for an active organization. An archived one is only listed for its owner, so they can restore it:
    // when it was archived, and when the server deletes it for good unless it's restored first.
    archivedAt: string | null;
    deletesAt: string | null;
    // It isn't paid for, so nobody can open it, not even its owner. Never true for an archived one.
    isLocked: boolean;
    // Whom the other members can ask when it's locked.
    ownerName: string | null;
    // Only for the owner, always null for everyone else: why it's locked, and when and why an open one will lock unless
    // they pay (locksAtReason is null exactly when locksAt is).
    lockReason: LockReason | null;
    locksAt: string | null;
    locksAtReason: LocksAtReason | null;
};

// The body of POST /organizations (Rust's CreateOrganizationResponse).
export type CreateOrganizationResponse = {
    organizationId: string;
    // True: it got no free trial, so it's locked until its owner pays.
    needsPayment: boolean;
    // When its free trial ends. null if it got none, or if payments are off.
    trialEndsAt: string | null;
};

// What a role can allow, as Rust sends it (OrganizationPermission, snake_case).
export type OrganizationPermission =
    | "view_members"
    | "invite_members"
    | "remove_members"
    | "change_member_roles"
    | "manage_roles"
    | "edit_organization"
    | "manage_join_requests"
    | "view_all_teams"
    | "view_member_sales"
    | "delete_member_sales";

// The body of GET /organizations/{organizationId}: one organization and the signed-in user's role in it
// (Rust's OrganizationDetails). Only for members, and never for an archived organization (both answer 404).
export type OrganizationDetails = {
    id: string;
    name: string;
    slug: string;
    currency: OrganizationCurrency;
    timeZone: OrganizationTimeZone;
    createdAt: string;
    roleId: string;
    roleName: string;
    isOwner: boolean;
    // What the user's role allows. Empty for the owner: `isOwner` already means every permission.
    permissions: OrganizationPermission[];
};

// The body of GET /organizations/{organizationId}/join-code and of POST .../join-code/regenerate
// (Rust's OrganizationJoinCodeResponse): the code people type to ask to join, e.g. "K7QM4XPA".
export type OrganizationJoinCodeResponse = {
    joinCode: string;
};

// The body of GET /organizations?page=N, as Rust sends it (FetchMyOrganizationsResponse).
// fetchMyOrganizationsQuery turns it into an OffsetPaginatedResult for LegendListOffset.
export type FetchMyOrganizationsResponse = {
    organizations: MyOrganization[];
    // Every organization in the list, across all pages.
    total: number;
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
    // The user asked to join an organization and its owner hasn't answered yet (GET /me/join-requests has one).
    hasPendingJoinRequest: boolean;
    // An organization invited the user's email and it can still be accepted (GET /me/invitations has one).
    hasPendingInvitation: boolean;
    // What the next organization the user creates gets. Only a preview: creating it decides.
    newOrganizationAccess: NewOrganizationAccess;
    // How long a free trial lasts.
    trialInDays: number;
};

// What fetchMyOrganizationsQuery returns: one page for LegendListOffset, plus what is the same on every page: the two
// pending flags, and what the next organization the user creates gets.
export type MyOrganizationsPageResult = OffsetPaginatedResult<MyOrganization> &
    Pick<
        FetchMyOrganizationsResponse,
        "hasPendingJoinRequest" | "hasPendingInvitation" | "newOrganizationAccess" | "trialInDays"
    >;

// One invitation sent to the user's email that they can still accept, in GET /me/invitations (Rust's
// MyOrganizationInvitation). `id` is what accept and decline take.
export type MyOrganizationInvitation = {
    id: string;
    organizationId: string;
    organizationName: string;
    inviterName: string;
    createdAt: string;
    expiresAt: string;
};

// The body of GET /me/invitations?page=N. fetchMyOrganizationInvitationsQuery turns it into an OffsetPaginatedResult.
export type FetchMyOrganizationInvitationsResponse = {
    invitations: MyOrganizationInvitation[];
    total: number;
    pageSize: number;
    nextPage: number | null;
};

// Where a join request stands (Rust's OrganizationJoinRequestStatus).
export type OrganizationJoinRequestStatus = "pending" | "accepted" | "declined";

// One of the user's own join requests, in GET /me/join-requests (Rust's MyOrganizationJoinRequest). The list keeps
// decided ones too. `decidedAt` is null while pending; `id` is what cancel takes.
export type MyOrganizationJoinRequest = {
    id: string;
    organizationId: string;
    organizationName: string;
    status: OrganizationJoinRequestStatus;
    createdAt: string;
    decidedAt: string | null;
};

// The body of POST /me/invitations/{invitationId}/accept: the organization just joined, so the app can open it.
export type AcceptMyOrganizationInvitationResponse = {
    organizationId: string;
};

// The body of GET /me/join-requests?page=N. fetchMyOrganizationJoinRequestsQuery turns it into an
// OffsetPaginatedResult.
export type FetchMyOrganizationJoinRequestsResponse = {
    joinRequests: MyOrganizationJoinRequest[];
    total: number;
    pageSize: number;
    nextPage: number | null;
};

// One member in GET /organizations/{organizationId}/members (Rust's OrganizationMemberListItem).
export type OrganizationMember = {
    userId: string;
    name: string;
    email: string;
    // Profile picture URL, null when they have none (initials are shown instead).
    image: string | null;
    roleId: string;
    roleName: string;
    isOwner: boolean;
    joinedAt: string;
};

// The body of GET /organizations/{organizationId}/members/{userId}: the member, plus what the signed-in user may do to
// them. Rust decides, so the app only shows or hides the buttons.
export type OrganizationMemberDetails = OrganizationMember & {
    // With change_member_roles, never for the owner. Also true on the user's own page.
    canChangeRole: boolean;
    // Only the owner, on someone else's page.
    canTransferOwnership: boolean;
    // With remove_members, never the owner, never yourself (that's canLeave). Also true for someone who leads a team:
    // Rust then answers 409 until the team has a new lead.
    canRemove: boolean;
    // On the user's own page, unless they're the owner. Also true for a team lead, like canRemove.
    canLeave: boolean;
    // On the user's own page, or with view_member_sales.
    canViewSales: boolean;
};

// The body of GET /organizations/{organizationId}/members?page=N, as Rust sends it (FetchOrganizationMembersResponse).
// fetchOrganizationMembersQuery turns it into an OrganizationMembersPageResult.
export type FetchOrganizationMembersResponse = {
    members: OrganizationMember[];
    total: number;
    pageSize: number;
    nextPage: number | null;
    // Someone asked to join with the join code and nobody answered yet. Always false without manage_join_requests.
    hasPendingJoinRequests: boolean;
    // An invitation was sent and is neither accepted nor expired. Always false without invite_members.
    hasPendingInvitations: boolean;
};

// One page of members, in the shape LegendListOffset expects, plus the two flags. The flags ignore search, sort and
// page: they are the same on every page.
export type OrganizationMembersPageResult = OffsetPaginatedResult<OrganizationMember> & {
    hasPendingJoinRequests: boolean;
    hasPendingInvitations: boolean;
};

// One pending join request in GET /organizations/{organizationId}/join-requests (Rust's
// OrganizationJoinRequestListItem): who asked, and when. `id` is what accept and decline take.
export type OrganizationJoinRequest = {
    id: string;
    userId: string;
    name: string;
    email: string;
    // Profile picture URL, null when they have none (initials are shown instead).
    image: string | null;
    createdAt: string;
};

// The body of GET /organizations/{organizationId}/join-requests?page=N. fetchOrganizationJoinRequestsQuery turns it
// into an OffsetPaginatedResult.
export type FetchOrganizationJoinRequestsResponse = {
    joinRequests: OrganizationJoinRequest[];
    // Every pending request of the organization, across all pages.
    total: number;
    pageSize: number;
    nextPage: number | null;
};

// One open invitation in GET /organizations/{organizationId}/invitations (Rust's OrganizationPendingInvitation):
// not accepted yet, still valid or expired. `id` is what revoke takes.
export type OrganizationInvitation = {
    id: string;
    email: string;
    invitedBy: string;
    inviterName: string;
    createdAt: string;
    expiresAt: string;
    // It can no longer be accepted; inviting the same email again sends a new one.
    isExpired: boolean;
};

// The body of GET /organizations/{organizationId}/invitations?page=N. fetchOrganizationInvitationsQuery turns it
// into an OffsetPaginatedResult.
export type FetchOrganizationInvitationsResponse = {
    invitations: OrganizationInvitation[];
    // Every open invitation of the organization, across all pages.
    total: number;
    pageSize: number;
    nextPage: number | null;
};

// The order of an organization's members list, as Rust takes it in `?sort=` (OrganizationMembersSort).
export type OrganizationMembersSort = "name" | "newest" | "oldest" | "role";

// What fetchOrganizationMembersQuery sends: the page, the search text (blank means everyone) and the order.
// Also the members query key, so each combination is cached on its own.
export type FetchOrganizationMembersInput = {
    page: number;
    search: string;
    sort: OrganizationMembersSort;
};

// One role of an organization, in GET /organizations/{organizationId}/roles (Rust's OrganizationRole). The owner role
// is first, then the default role (the one new members get), then custom roles by name.
export type OrganizationRole = {
    id: string;
    organizationId: string;
    name: string;
    isOwner: boolean;
    isDefault: boolean;
    createdAt: string;
};

// The body of GET /organizations/{organizationId}/roles?page=N.
export type FetchOrganizationRolesResponse = {
    roles: OrganizationRole[];
    total: number;
    pageSize: number;
    nextPage: number | null;
};

// The body of GET /organizations/{organizationId}/roles/all: every role, no paging.
export type FetchAllOrganizationRolesResponse = {
    roles: OrganizationRole[];
};

// One role with its permissions: GET /organizations/{organizationId}/roles/{roleId} (Rust's OrganizationRoleDetails).
// The owner role's `permissions` is always empty: `isOwner` already means every permission.
export type OrganizationRoleDetails = {
    id: string;
    name: string;
    isOwner: boolean;
    isDefault: boolean;
    createdAt: string;
    permissions: OrganizationPermission[];
};

// The body of POST /organizations/{organizationId}/roles: the new role's id.
export type CreateOrganizationRoleResponse = {
    roleId: string;
};

// One organization the signed-in user owns: GET /me/owned-organizations (Rust's OwnedOrganization). Owning any blocks
// deleting the account, archived ones too (they keep their owner until they're deleted for good).
export type OwnedOrganization = {
    id: string;
    name: string;
    isArchived: boolean;
};

// The body of GET /me/owned-organizations: every organization the user owns, no paging.
export type FetchMyOwnedOrganizationsResponse = {
    organizations: OwnedOrganization[];
};

// The two parts of an organization's Settings: the user's place in it, and the organization itself.
export type OrganizationSettingsTab = "you" | "organization";
