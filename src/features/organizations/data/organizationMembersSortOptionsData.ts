// TYPES
import type { OrganizationMembersSort } from "@/features/organizations/types/organizationsTypes";

// The orders the members list can be sorted in, in the order they're offered, with translation keys (not translated
// text: the component translates them while rendering). Name is Rust's default.
export const ORGANIZATION_MEMBERS_SORT_OPTIONS = [
    { value: "name", label: "OrganizationsData.sortByName" },
    { value: "newest", label: "OrganizationsData.sortByNewest" },
    { value: "oldest", label: "OrganizationsData.sortByOldest" },
    { value: "role", label: "OrganizationsData.sortByRole" },
] as const satisfies readonly {
    value: OrganizationMembersSort;
    label: `OrganizationsData.${string}`;
}[];

export const DEFAULT_ORGANIZATION_MEMBERS_SORT: OrganizationMembersSort = "name";
