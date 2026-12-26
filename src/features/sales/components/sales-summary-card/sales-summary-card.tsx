// COMPONENTS
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { SalesHighlightAmount } from "@/features/sales/components/sales-highlight-card/sales-highlight-amount";
import { SalesHighlightCard } from "@/features/sales/components/sales-highlight-card/sales-highlight-card";
import { SalesHighlightStats } from "@/features/sales/components/sales-highlight-card/sales-highlight-stats";
import { SalesSummaryCardLoading } from "@/features/sales/components/loading/sales-summary-card-loading";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type { SalesTotals } from "@/features/sales/types/salesTypes";

type SalesSummaryCardProps = {
    // Whose sales and from when, e.g. "Sales · Last 30 days".
    title: string;
    // The first page of those sales, always of the last 30 days: its totals cover all of them.
    query: UseQueryResult<SalesTotals & { totalItems?: number }>;
    // Opens all of them.
    onPress: () => void;
};

// Sales at a glance: what they add up to, compared with the 30 days before, how many there are and what one is worth on
// average. Tapping it opens all of them. On a team's and a member's page, with the same look as the card on Home.
export function SalesSummaryCard({ title, query, onPress }: SalesSummaryCardProps) {
    const sales = query.data;
    const hasFailedToLoad = query.isError && sales === undefined;

    // Instead of the tappable card, not inside it: "Try again" is a button of its own.
    if (hasFailedToLoad) {
        return (
            <SectionCard title={title}>
                <ErrorComponent query={query} />
            </SectionCard>
        );
    }

    return (
        <SalesHighlightCard title={title} onPress={onPress}>
            {query.isPending && <SalesSummaryCardLoading />}

            {sales && (
                <>
                    <SalesHighlightAmount sales={sales} period="30d" />
                    <SalesHighlightStats sales={sales} />
                </>
            )}
        </SalesHighlightCard>
    );
}
