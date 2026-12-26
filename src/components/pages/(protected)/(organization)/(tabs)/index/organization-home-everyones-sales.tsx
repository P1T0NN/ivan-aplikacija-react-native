// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { OrganizationHomeSalesOverview } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-sales-overview";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchSalesForOrganizationQuery } from "@/features/sales/queries/fetchSalesForOrganizationQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// DATA
import { DEFAULT_ORGANIZATION_SALES_FILTERS, DEFAULT_SALES_SORT } from "@/features/sales/data/salesOptionsData";

// Exactly what the organization's sales page asks for when it opens, so it opens with what's already loaded here.
const FIRST_SALES_PAGE = { page: 1, filters: DEFAULT_ORGANIZATION_SALES_FILTERS, sort: DEFAULT_SALES_SORT };

// Everyone's sales of the last 30 days, on the organization's Home. Only for a role with view_member_sales.
export function OrganizationHomeEveryonesSales() {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const organizationSalesQuery = useQuery({
        queryKey: salesQueryKeys.organizationSalesPage(organizationId, FIRST_SALES_PAGE),
        queryFn: () => fetchSalesForOrganizationQuery(organizationId, FIRST_SALES_PAGE),
    });

    const handleOpenAllSales = () => {
        router.push({ pathname: "/[organizationId]/sales", params: { organizationId } });
    };

    return (
        <OrganizationHomeSalesOverview
            title={t("OrganizationPage.OrganizationHomeEveryonesSales.title")}
            query={organizationSalesQuery}
            onOpenAll={handleOpenAllSales}
        />
    );
}
