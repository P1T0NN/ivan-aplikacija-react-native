// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// TYPES
import type {
    FetchDailySalesTotalsInput,
    FetchSalesForMemberInput,
    FetchSalesForOrganizationInput,
    FetchSalesForTeamInput,
} from "@/features/sales/types/salesTypes";

// Every sales query key.
export const salesQueryKeys = {
    // The organizations and teams the user can record a sale for (fetchMySaleOrganizationsQuery). Under organizations(),
    // so a change to the user's organizations refreshes it. A change to their teams doesn't, but "Record a sale" loads
    // it again each time it opens.
    mySaleOrganizations: () =>
        [...organizationsQueryKeys.organizations(), "my-sale-organizations"] as const,

    // An organization's custom sale fields (fetchSaleFieldsQuery), for the list and each field's page.
    saleFields: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "sale-fields"] as const,

    // Everyone's sales in one organization: every page. Under organization(id), so refreshing the organization refreshes
    // them, and so does recording or deleting a sale.
    organizationSales: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "sales"] as const,

    // One page of them, for one set of filters and order (fetchSalesForOrganizationQuery).
    organizationSalesPage: (
        organizationId: string,
        { page, filters, sort }: FetchSalesForOrganizationInput,
    ) =>
        [...salesQueryKeys.organizationSales(organizationId), { page, filters, sort }] as const,

    // What was sold on each day, everyone's or one member's (fetchDailySalesTotalsQuery). Under organizationSales(id), so it's
    // refreshed together with the sales.
    dailySalesTotals: (organizationId: string, { period, userId }: FetchDailySalesTotalsInput) =>
        [...salesQueryKeys.organizationSales(organizationId), "daily-totals", { period, userId }] as const,

    // One member's sales in one organization: every page. Under organizationMember(id, userId), so refreshing the member
    // refreshes them.
    memberSales: (organizationId: string, userId: string) =>
        [...organizationsQueryKeys.organizationMember(organizationId, userId), "sales"] as const,

    // One page of them, for one set of filters and order (fetchSalesForMemberQuery).
    memberSalesPage: (
        organizationId: string,
        userId: string,
        { page, filters, sort }: FetchSalesForMemberInput,
    ) =>
        [...salesQueryKeys.memberSales(organizationId, userId), { page, filters, sort }] as const,

    // One team's sales: every page. Under team(id), so refreshing the team refreshes them.
    teamSales: (organizationId: string, teamId: string) =>
        [...teamsQueryKeys.team(organizationId, teamId), "sales"] as const,

    // One page of them, for one period and order (fetchSalesForTeamQuery).
    teamSalesPage: (
        organizationId: string,
        teamId: string,
        { page, filters, sort }: FetchSalesForTeamInput,
    ) =>
        [...salesQueryKeys.teamSales(organizationId, teamId), { page, filters, sort }] as const,
};
