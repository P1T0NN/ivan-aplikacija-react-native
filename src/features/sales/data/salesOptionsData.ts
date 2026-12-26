// TYPES
import type {
    MemberSalesFilters,
    OrganizationSalesFilters,
    SalesPeriodPreset,
    SalesSort,
    TeamSalesFilters,
} from "@/features/sales/types/salesTypes";

// The period buttons above a list of sales, in order, except "Custom". `days` counts today: 7 is today and the 6 days
// before it. Labels are translation keys: the component translates them while rendering.
export const SALES_PERIOD_PRESET_OPTIONS = [
    { value: "today", days: 1, label: "SalesData.today" },
    { value: "7d", days: 7, label: "SalesData.last7Days" },
    { value: "30d", days: 30, label: "SalesData.last30Days" },
    { value: "90d", days: 90, label: "SalesData.last90Days" },
] as const satisfies readonly {
    value: SalesPeriodPreset;
    days: number;
    label: `SalesData.${string}`;
}[];

// The orders sales can be sorted in, in the order they're offered. Newest is Rust's default.
export const SALES_SORT_OPTIONS = [
    { value: "newest", label: "SalesData.sortByNewest" },
    { value: "oldest", label: "SalesData.sortByOldest" },
    { value: "highest_amount", label: "SalesData.sortByHighestAmount" },
    { value: "lowest_amount", label: "SalesData.sortByLowestAmount" },
] as const satisfies readonly {
    value: SalesSort;
    label: `SalesData.${string}`;
}[];

export const DEFAULT_SALES_SORT: SalesSort = "newest";

// What a member's sales open with.
export const DEFAULT_MEMBER_SALES_FILTERS: MemberSalesFilters = { period: "30d", teamId: null };

// What a team's sales open with, and what the card on the team's page shows: the same, so the page opens with what the
// card already loaded.
export const DEFAULT_TEAM_SALES_FILTERS: TeamSalesFilters = { period: "30d" };

// What an organization's sales open with, and what the card on its Home shows, like a team's.
export const DEFAULT_ORGANIZATION_SALES_FILTERS: OrganizationSalesFilters = { period: "30d", teamId: null };
