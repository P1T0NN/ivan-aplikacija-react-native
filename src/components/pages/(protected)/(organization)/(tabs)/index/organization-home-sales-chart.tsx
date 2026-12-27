// LIBRARIES
import { useQuery } from "@tanstack/react-query";

// COMPONENTS
import { SalesDailyChart } from "@/features/sales/components/sales-daily-chart/sales-daily-chart";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchDailySalesTotalsQuery } from "@/features/sales/queries/fetchDailySalesTotalsQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

type OrganizationHomeSalesChartProps = {
    // Only this member's sales. Left out: everyone's.
    userId?: string;
};

// The chart in the big card on the organization's Home: a bar for each of the last 30 days.
export function OrganizationHomeSalesChart({ userId }: OrganizationHomeSalesChartProps) {
    const { id: organizationId } = useCurrentOrganization();

    // The same period as the card's total.
    const dailyTotalsInput = { period: "30d", userId } as const;

    const dailyTotalsQuery = useQuery({
        queryKey: salesQueryKeys.dailySalesTotals(organizationId, dailyTotalsInput),
        queryFn: () => fetchDailySalesTotalsQuery(organizationId, dailyTotalsInput),
    });
    const dailyTotals = dailyTotalsQuery.data ?? [];

    const hasFailedToLoad = dailyTotalsQuery.isError && dailyTotalsQuery.data === undefined;

    // SYSTEM DESIGN: no ErrorComponent, unlike other failed queries. The chart is an extra inside a tappable card that
    // already shows the total, and a "Try again" button can't be inside it. It loads again with the rest of Home.
    if (hasFailedToLoad) return null;

    return <SalesDailyChart dailyTotals={dailyTotals} />;
}
