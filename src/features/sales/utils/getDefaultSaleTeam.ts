// TYPES
import type { SaleOrganization, SaleTeam } from "@/features/sales/types/salesTypes";

// Which team "Record a sale" starts with: the user's only one in the organization. With more, they pick one.
export function getDefaultSaleTeam(organization: SaleOrganization | undefined): SaleTeam | undefined {
    return organization?.teams.length === 1 ? organization.teams[0] : undefined;
}
