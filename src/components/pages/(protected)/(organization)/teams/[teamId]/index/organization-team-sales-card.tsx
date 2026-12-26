// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { SalesSummaryCard } from "@/features/sales/components/sales-summary-card/sales-summary-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchSalesForTeamQuery } from "@/features/sales/queries/fetchSalesForTeamQuery";
import { salesQueryKeys } from "@/features/sales/data/salesQueryKeysData";

// DATA
import { DEFAULT_SALES_SORT, DEFAULT_TEAM_SALES_FILTERS } from "@/features/sales/data/salesOptionsData";

// TYPES
import type { TeamDetails } from "@/features/teams/types/teamsTypes";

type OrganizationTeamSalesCardProps = {
    team: TeamDetails;
};

// Exactly what the team's sales page asks for when it opens, so it opens with what's already loaded here.
const FIRST_SALES_PAGE = { page: 1, filters: DEFAULT_TEAM_SALES_FILTERS, sort: DEFAULT_SALES_SORT };

// How the team is doing, at a glance: what its sales of the last 30 days add up to and how many there are. Tapping it opens
// all of them, with the other periods. Only for who may see them (Rust's canViewSales): nothing for anyone else.
export function OrganizationTeamSalesCard({ team }: OrganizationTeamSalesCardProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const teamSalesQuery = useQuery({
        queryKey: salesQueryKeys.teamSalesPage(organizationId, team.id, FIRST_SALES_PAGE),
        queryFn: () => fetchSalesForTeamQuery(organizationId, team.id, FIRST_SALES_PAGE),
        // Rust would only answer 403.
        enabled: team.canViewSales,
    });

    const handleOpenTeamSales = () => {
        router.push({
            pathname: "/[organizationId]/teams/[teamId]/team-sales",
            params: { organizationId, teamId: team.id },
        });
    };

    if (!team.canViewSales) return null;

    return (
        <SalesSummaryCard
            title={t("OrganizationTeamPage.OrganizationTeamSalesCard.title")}
            query={teamSalesQuery}
            onPress={handleOpenTeamSales}
        />
    );
}
