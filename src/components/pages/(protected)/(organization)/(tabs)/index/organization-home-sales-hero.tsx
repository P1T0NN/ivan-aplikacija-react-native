// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { OrganizationHomeSalesChart } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-sales-chart";
import { SalesHighlightAmount } from "@/features/sales/components/sales-highlight-card/sales-highlight-amount";
import { SalesHighlightCard } from "@/features/sales/components/sales-highlight-card/sales-highlight-card";
import { SalesHighlightStats } from "@/features/sales/components/sales-highlight-card/sales-highlight-stats";

// TYPES
import type { SalesTotals } from "@/features/sales/types/salesTypes";

type OrganizationHomeSalesHeroProps = {
    // Whose sales, e.g. "Your sales".
    title: string;
    // Of the last 30 days.
    sales: SalesTotals & { totalItems?: number };
    // The member whose sales these are, for the chart. Left out: everyone's.
    userId?: string;
    // Opens all of them.
    onPress: () => void;
};

// The big card on the organization's Home, in the organization's own color (like its avatar): what the sales of the last 30
// days add up to, compared with the 30 days before, a bar for each day, how many there are, and what one is worth on average.
export function OrganizationHomeSalesHero({
    title,
    sales,
    userId,
    onPress,
}: OrganizationHomeSalesHeroProps) {
    const { t } = useTranslation();

    const hasSales = (sales.totalItems ?? 0) > 0;

    return (
        <SalesHighlightCard
            title={title}
            subtitle={t("OrganizationPage.OrganizationHomeSalesHero.period")}
            onPress={onPress}
        >
            <SalesHighlightAmount sales={sales} period="30d" />

            {hasSales && <OrganizationHomeSalesChart userId={userId} />}

            <SalesHighlightStats sales={sales} />
        </SalesHighlightCard>
    );
}
