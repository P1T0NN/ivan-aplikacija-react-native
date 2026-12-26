// TYPES
import type { SaleOrganization } from "@/features/sales/types/salesTypes";

// Which organization "Record a sale" starts with: the only one, otherwise the one it was opened from, otherwise the one
// opened last on this phone. Undefined when none of those is in the list (e.g. the user left it): they pick one.
export function getDefaultSaleOrganization(
    organizations: SaleOrganization[],
    openedFromId: string | undefined,
    lastOrganizationId: string | null,
): SaleOrganization | undefined {
    if (organizations.length === 1) return organizations[0];

    return (
        organizations.find(({ id }) => id === openedFromId) ??
        organizations.find(({ id }) => id === lastOrganizationId)
    );
}
