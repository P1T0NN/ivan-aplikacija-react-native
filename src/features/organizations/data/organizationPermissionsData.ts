// TYPES
import type { SymbolViewProps } from "expo-symbols";
import type { OrganizationPermission } from "@/features/organizations/types/organizationsTypes";

// The sections permissions are shown in (role checklist, "What you can do"), in order, each with a translation key
// for its title. Grouped by what they control, so "Remove members" isn't next to "Manage roles".
export const ORGANIZATION_PERMISSION_GROUP_OPTIONS = [
    { group: "members", label: "OrganizationsData.permissionGroupMembers" },
    { group: "roles", label: "OrganizationsData.permissionGroupRoles" },
    { group: "teams", label: "OrganizationsData.permissionGroupTeams" },
    { group: "sales", label: "OrganizationsData.permissionGroupSales" },
    { group: "organization", label: "OrganizationsData.permissionGroupOrganization" },
] as const satisfies readonly { group: string; label: `OrganizationsData.${string}` }[];

type OrganizationPermissionGroup = (typeof ORGANIZATION_PERMISSION_GROUP_OPTIONS)[number]["group"];

// Every permission a role can have, in the order they're shown (by section, then within it), with its section, an
// icon and a translation key (not translated text: the component translates it while rendering).
export const ORGANIZATION_PERMISSION_OPTIONS = [
    {
        permission: "view_members",
        group: "members",
        icon: { ios: "person.2", android: "group" },
        label: "OrganizationsData.viewMembers",
    },
    {
        permission: "invite_members",
        group: "members",
        icon: { ios: "person.badge.plus", android: "person_add" },
        label: "OrganizationsData.inviteMembers",
    },
    {
        permission: "manage_join_requests",
        group: "members",
        icon: { ios: "tray", android: "inbox" },
        label: "OrganizationsData.manageJoinRequests",
    },
    {
        permission: "remove_members",
        group: "members",
        icon: { ios: "person.badge.minus", android: "person_remove" },
        label: "OrganizationsData.removeMembers",
    },
    {
        permission: "change_member_roles",
        group: "roles",
        icon: { ios: "arrow.left.arrow.right", android: "swap_horiz" },
        label: "OrganizationsData.changeMemberRoles",
    },
    {
        permission: "manage_roles",
        group: "roles",
        icon: { ios: "shield", android: "shield" },
        label: "OrganizationsData.manageRoles",
    },
    // Only seeing them: managing a team is for its lead and the owner, never a permission. Without it, a member only sees
    // the teams they're in.
    {
        permission: "view_all_teams",
        group: "teams",
        icon: { ios: "person.3", android: "groups" },
        label: "OrganizationsData.viewAllTeams",
    },
    // Only other members' sales: everyone sees their own without it.
    {
        permission: "view_member_sales",
        group: "sales",
        icon: { ios: "banknote", android: "payments" },
        label: "OrganizationsData.viewMemberSales",
    },
    // Only other members' sales: everyone may delete their own without it.
    {
        permission: "delete_member_sales",
        group: "sales",
        icon: { ios: "trash", android: "delete" },
        label: "OrganizationsData.deleteMemberSales",
    },
    {
        permission: "edit_organization",
        group: "organization",
        icon: { ios: "pencil", android: "edit" },
        label: "OrganizationsData.editOrganization",
    },
] as const satisfies readonly {
    permission: OrganizationPermission;
    group: OrganizationPermissionGroup;
    icon: SymbolViewProps["name"];
    label: `OrganizationsData.${string}`;
}[];
