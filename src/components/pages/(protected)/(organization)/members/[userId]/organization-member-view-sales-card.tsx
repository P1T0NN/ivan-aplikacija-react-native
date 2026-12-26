// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { SalesSummaryCard } from "@/features/sales/components/sales-summary-card/sales-summary-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchSalesForMemberQuery } from "@/features/sales/queries/fetchSalesForMemberQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// DATA
import { DEFAULT_MEMBER_SALES_FILTERS, DEFAULT_SALES_SORT } from "@/features/sales/data/salesOptionsData";

// TYPES
import type { OrganizationMemberDetails } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberViewSalesCardProps = {
    member: OrganizationMemberDetails;
};

// Exactly what the member's sales page asks for when it opens, so it opens with what's already loaded here.
const FIRST_SALES_PAGE = { page: 1, filters: DEFAULT_MEMBER_SALES_FILTERS, sort: DEFAULT_SALES_SORT };

// "Ana Sales · Last 30 days" on the member's page ("Your sales" on the user's own): what they sold, at a glance. Tapping it opens all of their sales, with
// the other periods. Nothing for someone who may not see them (Rust's canViewSales).
export function OrganizationMemberViewSalesCard({ member }: OrganizationMemberViewSalesCardProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();
    const { data: session } = authClient.useSession();

    const isCurrentUser = member.userId === session?.user.id;
    const titleLabel = isCurrentUser
        ? t("OrganizationMemberPage.OrganizationMemberViewSalesCard.yourTitle")
        : t("OrganizationMemberPage.OrganizationMemberViewSalesCard.title", { memberName: member.name });

    const memberSalesQuery = useQuery({
        queryKey: salesQueryKeys.memberSalesPage(organizationId, member.userId, FIRST_SALES_PAGE),
        queryFn: () => fetchSalesForMemberQuery(organizationId, member.userId, FIRST_SALES_PAGE),
        // Rust would only answer 403.
        enabled: member.canViewSales,
    });

    const handleViewSales = () => {
        router.push({
            pathname: "/[organizationId]/members/[userId]/sales",
            params: { organizationId, userId: member.userId },
        });
    };

    if (!member.canViewSales) return null;

    return (
        <SalesSummaryCard
            title={titleLabel}
            query={memberSalesQuery}
            onPress={handleViewSales}
        />
    );
}
