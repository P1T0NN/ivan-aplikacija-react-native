// REACT IMPORTS
import { useState } from "react";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { SaleSheet } from "@/features/sales/components/sale-sheet/sale-sheet";
import { OrganizationHomeLatestSaleRow } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-latest-sale-row";

// TYPES
import type { HomeSale } from "@/features/sales/types/salesTypes";

type OrganizationHomeLatestSalesProps = {
    // Newest first; only the first few are shown.
    sales: HomeSale[];
    // Opens all of them.
    onOpenAll: () => void;
};

const LATEST_SALES_SHOWN = 5;

// The last few sales on the organization's Home, and a row that opens all of them. Tapping a sale opens the same sheet as in
// the lists of sales.
export function OrganizationHomeLatestSales({ sales, onOpenAll }: OrganizationHomeLatestSalesProps) {
    const { t } = useTranslation();

    // The sale whose sheet is open; null while it's closed.
    const [openedSale, setOpenedSale] = useState<HomeSale | null>(null);

    const latestSales = sales.slice(0, LATEST_SALES_SHOWN);

    const handleCloseSheet = () => {
        setOpenedSale(null);
    };

    return (
        <>
            <SectionCard title={t("OrganizationPage.OrganizationHomeLatestSales.title")}>
                {latestSales.map((sale) => (
                    <OrganizationHomeLatestSaleRow key={sale.id} sale={sale} onOpen={setOpenedSale} />
                ))}

                <ListRow
                    label={t("OrganizationPage.OrganizationHomeLatestSales.seeAll")}
                    icon={{ ios: "list.bullet", android: "list" }}
                    accessory="chevron"
                    onPress={onOpenAll}
                />
            </SectionCard>

            <SaleSheet sale={openedSale} onClose={handleCloseSheet} />
        </>
    );
}
