// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationHomeLatestSales } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-latest-sales";
import { OrganizationHomeSalesHero } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-sales-hero";
import { OrganizationHomeSalesLoading } from "@/components/pages/(protected)/(organization)/(tabs)/index/loading/organization-home-sales-loading";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type { HomeSale, SalesTotals } from "@/features/sales/types/salesTypes";

type OrganizationHomeSalesOverviewProps = {
    // Whose sales, e.g. "Your sales".
    title: string;
    // Their first page, newest first: its totals cover all of them.
    query: UseQueryResult<SalesTotals & { items: HomeSale[]; totalItems?: number }>;
    // The member whose sales these are. Left out: everyone's.
    userId?: string;
    // Opens all of them.
    onOpenAll: () => void;
};

// Sales on the organization's Home: the big card with what they add up to, then the latest few. One request for
// both; only the chart in the card has its own.
export function OrganizationHomeSalesOverview({
    title,
    query,
    userId,
    onOpenAll,
}: OrganizationHomeSalesOverviewProps) {
    const sales = query.data;

    if (query.isPending) return <OrganizationHomeSalesLoading />;

    if (!sales) {
        return (
            <SectionCard title={title}>
                <ErrorComponent query={query} />
            </SectionCard>
        );
    }

    const hasSales = sales.items.length > 0;

    return (
        <View className="gap-6">
            <OrganizationHomeSalesHero
                title={title}
                sales={sales}
                userId={userId}
                onPress={onOpenAll}
            />

            {hasSales && <OrganizationHomeLatestSales sales={sales.items} onOpenAll={onOpenAll} />}
        </View>
    );
}
