// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import Animated, { FadeInUp, LinearTransition } from "react-native-reanimated";

// COMPONENTS
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { useHomeExample } from "@/components/pages/(protected)/(tabs)/index/home-example-provider";
import { HomeHeading } from "@/components/pages/(protected)/(tabs)/index/home-heading";
import { HomePlayOnScroll } from "@/components/pages/(protected)/(tabs)/index/home-play-on-scroll";
import { HomeSalePad } from "@/components/pages/(protected)/(tabs)/index/home-sale-pad";
import { OrganizationHomeHeader } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-header";
import { OrganizationHomeLatestSaleRow } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-latest-sale-row";
import { SalesDailyChart } from "@/features/sales/components/sales-daily-chart/sales-daily-chart";
import { SalesHighlightAmount } from "@/features/sales/components/sales-highlight-card/sales-highlight-amount";
import { SalesHighlightCard } from "@/features/sales/components/sales-highlight-card/sales-highlight-card";
import { SalesHighlightStats } from "@/features/sales/components/sales-highlight-card/sales-highlight-stats";

const LATEST_SALES_SHOWN = 3;

const SALE_ENTERING = FadeInUp.duration(350);
const SALE_MOVING = LinearTransition.duration(300);

// The example organization's Home on the app's Home, with amounts to tap between the total and the latest sales, so both can be
// seen changing.
export function HomeSell() {
    const { t } = useTranslation();

    const { totals, dailyTotals, latestSales } = useHomeExample();

    const shownSales = latestSales.slice(0, LATEST_SALES_SHOWN);

    // The example has nothing to open: pointerEvents below keeps its sales from being tapped.
    const handleOpenSale = () => {};

    return (
        <View className="gap-6">
            <HomeHeading title={t("HomePage.HomeSell.title")} description={t("HomePage.HomeSell.description")} />

            <View className="gap-4 px-5">
                <OrganizationHomeHeader />

                <HomePlayOnScroll>
                    <SalesHighlightCard
                        title={t("HomePage.HomeSell.yourSales")}
                        subtitle={t("OrganizationPage.OrganizationHomeSalesHero.period")}
                    >
                        <SalesHighlightAmount sales={totals} period="30d" />
                        <SalesDailyChart dailyTotals={dailyTotals} />
                        <SalesHighlightStats sales={totals} />
                    </SalesHighlightCard>
                </HomePlayOnScroll>

                <HomeSalePad />

                <SectionCard title={t("HomePage.HomeSell.latestSales")} className="overflow-hidden">
                    {shownSales.map((sale) => (
                        <Animated.View
                            key={sale.id}
                            entering={SALE_ENTERING}
                            layout={SALE_MOVING}
                            pointerEvents="none"
                        >
                            <OrganizationHomeLatestSaleRow sale={sale} onOpen={handleOpenSale} />
                        </Animated.View>
                    ))}
                </SectionCard>
            </View>
        </View>
    );
}
