// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { OrganizationHomeSalesOverview } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-sales-overview";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchSalesForMemberQuery } from "@/features/sales/queries/fetchSalesForMemberQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// DATA
import { DEFAULT_MEMBER_SALES_FILTERS, DEFAULT_SALES_SORT } from "@/features/sales/data/salesOptionsData";

// Exactly what the user's own sales page asks for when it opens, so it opens with what's already loaded here.
const FIRST_SALES_PAGE = { page: 1, filters: DEFAULT_MEMBER_SALES_FILTERS, sort: DEFAULT_SALES_SORT };

// The signed-in user's own sales of the last 30 days, on the organization's Home. Rust lets every member read their own.
export function OrganizationHomeYourSales() {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();
    const { data: session } = authClient.useSession();
    
    // Always there on this screen: it's signed-in only. "" only keeps the types simple, and is never sent (`enabled`).
    const userId = session?.user.id ?? "";

    const yourSalesQuery = useQuery({
        queryKey: salesQueryKeys.memberSalesPage(organizationId, userId, FIRST_SALES_PAGE),
        queryFn: () => fetchSalesForMemberQuery(organizationId, userId, FIRST_SALES_PAGE),
        enabled: userId !== "",
    });

    const handleOpenAllSales = () => {
        router.push({
            pathname: "/[organizationId]/members/[userId]/sales",
            params: { organizationId, userId },
        });
    };

    return (
        <OrganizationHomeSalesOverview
            title={t("OrganizationPage.OrganizationHomeYourSales.title")}
            query={yourSalesQuery}
            userId={userId}
            onOpenAll={handleOpenAllSales}
        />
    );
}
