// TYPES
import type { DayRange } from "@/components/ui/custom-components/date-range-picker/dateRangePickerTypes";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";
import type { OrganizationCurrency } from "@/features/organizations/types/organizationsTypes";

// One of the user's own teams in an organization (Rust's SaleTeam).
export type SaleTeam = {
    id: string;
    name: string;
};

// What a custom sale field accepts: only digits, no digits, or anything.
export type SaleFieldType = "number" | "text" | "any";

// One custom field an organization added to "Record a sale" (Rust's SaleField). The amount and the team are part of every
// sale, so they are never one of these.
export type SaleField = {
    id: string;
    name: string;
    type: SaleFieldType;
    // False: a sale can't be recorded while it's blank.
    isOptional: boolean;
};

// The body of GET /organizations/{organizationId}/sale-fields, in the order they're shown. No paging: at most 10.
export type FetchSaleFieldsResponse = {
    fields: SaleField[];
};

// What the form for creating or editing a field holds.
export type SaleFieldFormValues = {
    name: string;
    type: SaleFieldType;
    isOptional: boolean;
};

// One organization the user can record a sale in (Rust's SaleOrganization).
export type SaleOrganization = {
    id: string;
    name: string;
    currency: OrganizationCurrency;
    // Only the teams the user is in. Empty: in none, and then a sale has no team.
    teams: SaleTeam[];
    // Its custom fields, in the order they're shown.
    fields: SaleField[];
};

// The body of GET /me/sale-organizations: everything "Record a sale" can pick from, no paging.
export type FetchMySaleOrganizationsResponse = {
    organizations: SaleOrganization[];
};

// The answer to one custom field, saved with a sale.
export type SaleFieldAnswer = {
    name: string;
    value: string;
};

// One sale of a member (Rust's MemberSaleListItem).
export type MemberSale = {
    id: string;
    // In cents of the organization's currency: 12.50 is 1250. Show it with formatMoney.
    amount: number;
    // Both null when the seller was in no team, or the team was deleted since.
    teamId: string | null;
    teamName: string | null;
    // The answers to the custom fields, with each field's name as it was then. Blank ones aren't in it.
    fields: SaleFieldAnswer[];
    createdAt: string;
    // The signed-in user may delete it: they recorded it, or their role has delete_member_sales.
    canDelete: boolean;
};

// What every list of sales adds up to, in cents, and the same for the period it's compared with (getPreviousSalesPeriod).
// All of them cover every sale that matches the filters, across all pages.
export type SalesTotals = {
    totalAmount: number;
    // How many sales the previous period has, and their sum. Rust sends null only when it wasn't asked to compare.
    previousTotal: number | null;
    previousTotalAmount: number | null;
};

// The body of GET /organizations/{organizationId}/members/{userId}/sales?page=N, as Rust sends it.
// fetchSalesForMemberQuery turns it into an OffsetPaginatedResult for LegendListOffset.
export type FetchSalesForMemberResponse = SalesTotals & {
    // The member's name, for the page's title. Always there, also without any sales.
    memberName: string;
    sales: MemberSale[];
    // Every sale that matches the filters, across all pages.
    total: number;
    // Every team they have sales for, whatever the filters are.
    teams: SaleTeam[];
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
};

// What fetchSalesForMemberQuery returns: one page for LegendListOffset, plus the member's name, the sum and the teams
// for the filter.
export type MemberSalesPageResult = OffsetPaginatedResult<MemberSale> & SalesTotals & {
    // What it was fetched with, so SalesTotalCard knows if the sum is still right while another page or sort loads.
    filters: MemberSalesFilters;
    memberName: string;
    teams: SaleTeam[];
};

// The order of a list of sales (a member's, a team's or an organization's), as Rust takes it (SalesSort).
export type SalesSort = "newest" | "oldest" | "highest_amount" | "lowest_amount";

export type SalesPeriodPreset = "today" | "7d" | "30d" | "90d";

// The period buttons: one of the presets, or the days picked under "Custom".
export type SalesPeriod = SalesPeriodPreset | DayRange;

export type MemberSalesFilters = {
    period: SalesPeriod;
    // null: every team, and sales without one.
    teamId: string | null;
};

// Which page of a member's sales to fetch, and how (fetchSalesForMemberQuery).
export type FetchSalesForMemberInput = {
    page: number;
    filters: MemberSalesFilters;
    sort: SalesSort;
};

// One sale of a team (Rust's TeamSaleListItem).
export type TeamSale = {
    id: string;
    // In cents of the organization's currency: 12.50 is 1250. Show it with formatMoney.
    amount: number;
    // null when the seller deleted their account since. They may also have left the team or the organization.
    sellerId: string | null;
    sellerName: string;
    // Profile picture URL, null when they have none.
    sellerImage: string | null;
    // The answers to the custom fields, with each field's name as it was then. Blank ones aren't in it.
    fields: SaleFieldAnswer[];
    createdAt: string;
    canDelete: boolean;
};

// The body of GET /organizations/{organizationId}/teams/{teamId}/sales?page=N, as Rust sends it.
// fetchSalesForTeamQuery turns it into an OffsetPaginatedResult for LegendListOffset.
export type FetchSalesForTeamResponse = SalesTotals & {
    // The team's name, for the page's title. Always there, also without any sales.
    teamName: string;
    sales: TeamSale[];
    // Every sale that matches the filters, across all pages.
    total: number;
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
};

// What fetchSalesForTeamQuery returns: one page for LegendListOffset, plus the team's name and the sum.
export type TeamSalesPageResult = OffsetPaginatedResult<TeamSale> & SalesTotals & {
    // Like in MemberSalesPageResult.
    filters: TeamSalesFilters;
    teamName: string;
};

export type TeamSalesFilters = {
    period: SalesPeriod;
};

// Which page of a team's sales to fetch, and how (fetchSalesForTeamQuery).
export type FetchSalesForTeamInput = {
    page: number;
    filters: TeamSalesFilters;
    sort: SalesSort;
};

// One sale of an organization (Rust's OrganizationSaleListItem): a team's sale, plus the team it was for.
export type OrganizationSale = TeamSale & {
    // Both null when the seller was in no team, or the team was deleted since.
    teamId: string | null;
    teamName: string | null;
};

// The body of GET /organizations/{organizationId}/sales?page=N, as Rust sends it.
// fetchSalesForOrganizationQuery turns it into an OffsetPaginatedResult for LegendListOffset.
export type FetchSalesForOrganizationResponse = SalesTotals & {
    // Not used: every screen of an organization already has its name (useCurrentOrganization).
    organizationName: string;
    sales: OrganizationSale[];
    // Every sale that matches the filters, across all pages.
    total: number;
    // Every team that has sales, whatever the filters are.
    teams: SaleTeam[];
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
};

// What fetchSalesForOrganizationQuery returns: one page for LegendListOffset, plus the sum and the teams for the filter.
export type OrganizationSalesPageResult = OffsetPaginatedResult<OrganizationSale> & SalesTotals & {
    // Like in MemberSalesPageResult.
    filters: OrganizationSalesFilters;
    teams: SaleTeam[];
};

export type OrganizationSalesFilters = {
    period: SalesPeriod;
    // null: every team, and sales without one.
    teamId: string | null;
};

// Which page of an organization's sales to fetch, and how (fetchSalesForOrganizationQuery).
export type FetchSalesForOrganizationInput = {
    page: number;
    filters: OrganizationSalesFilters;
    sort: SalesSort;
};

// What SaleSheet needs of a sale, from any of the lists. A member's own list has no seller: the page is about them.
export type SaleSheetSale = Pick<MemberSale, "id" | "amount" | "createdAt" | "canDelete"> &
    Partial<Pick<TeamSale, "sellerId" | "sellerName">>;

// One of the latest sales on an organization's Home: everyone's come with the seller, the user's own without.
export type HomeSale = SaleSheetSale & Pick<MemberSale, "teamName"> & Partial<Pick<TeamSale, "sellerImage">>;

// What was sold on one day (Rust's DailySalesTotal).
export type DailySalesTotal = {
    // "2026-12-24", in the phone's time zone.
    day: string;
    // How many sales, and what they add up to, in cents.
    total: number;
    totalAmount: number;
};

// The body of GET /organizations/{organizationId}/sales/daily-totals: only the days that have sales, oldest first.
export type FetchDailySalesTotalsResponse = {
    days: DailySalesTotal[];
};

// Whose sales to add up per day, and for which days (fetchDailySalesTotalsQuery).
export type FetchDailySalesTotalsInput = {
    period: SalesPeriod;
    // Left out: everyone's in the organization.
    userId?: string;
};
