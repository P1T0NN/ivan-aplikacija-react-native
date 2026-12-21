// TYPES
import type { SymbolViewProps } from "expo-symbols";
import type { OrganizationPermission } from "@/features/organizations/types/organizationsTypes";

// Every permission a role can have, in the order they're shown, with an icon and a translation key (not translated
// text: the component translates it while rendering).
export const ORGANIZATION_PERMISSION_OPTIONS = [
    {
        permission: "view_members",
        icon: { ios: "person.2", android: "group" },
        label: "OrganizationsData.viewMembers",
    },
    {
        permission: "invite_members",
        icon: { ios: "person.badge.plus", android: "person_add" },
        label: "OrganizationsData.inviteMembers",
    },
    {
        permission: "remove_members",
        icon: { ios: "person.badge.minus", android: "person_remove" },
        label: "OrganizationsData.removeMembers",
    },
    {
        permission: "change_member_roles",
        icon: { ios: "arrow.left.arrow.right", android: "swap_horiz" },
        label: "OrganizationsData.changeMemberRoles",
    },
    {
        permission: "manage_roles",
        icon: { ios: "shield", android: "shield" },
        label: "OrganizationsData.manageRoles",
    },
    {
        permission: "edit_organization",
        icon: { ios: "pencil", android: "edit" },
        label: "OrganizationsData.editOrganization",
    },
    {
        permission: "manage_join_requests",
        icon: { ios: "tray", android: "inbox" },
        label: "OrganizationsData.manageJoinRequests",
    },
] as const satisfies readonly {
    permission: OrganizationPermission;
    icon: SymbolViewProps["name"];
    label: `OrganizationsData.${string}`;
}[];
