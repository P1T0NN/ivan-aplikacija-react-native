// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

// Whether a sale can lead to its seller's member page: for a role that may see members, and unless the seller deleted
// their account (null) or the list has no sellers (undefined).
export function canOpenSaleSeller(organization: OrganizationDetails, sellerId: string | null | undefined) {
    return Boolean(sellerId) && hasOrganizationPermission(organization, "view_members");
}
