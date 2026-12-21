// TYPES
import type {
    OrganizationDetails,
    OrganizationPermission,
} from "@/features/organizations/types/organizationsTypes";

// Whether the user's role in this organization allows `permission`. The owner can do everything (Rust sends them no
// permission list), so it's true for them. The same rule Rust applies, so the app hides what Rust would refuse (403).
export function hasOrganizationPermission(
    organization: OrganizationDetails,
    permission: OrganizationPermission,
) {
    return organization.isOwner || organization.permissions.includes(permission);
}
