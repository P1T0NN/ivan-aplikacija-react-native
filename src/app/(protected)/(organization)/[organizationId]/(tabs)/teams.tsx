// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { OrganizationTeamCard } from "@/components/pages/(protected)/(organization)/(tabs)/teams/organization-team-card";
import { OrganizationTeamsEmpty } from "@/components/pages/(protected)/(organization)/(tabs)/teams/organization-teams-empty";
import { OrganizationTeamsHeader } from "@/components/pages/(protected)/(organization)/(tabs)/teams/organization-teams-header";
import { OrganizationTeamsLoading } from "@/components/pages/(protected)/(organization)/(tabs)/teams/loading/organization-teams-loading";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchOrganizationTeamsQuery } from "@/features/teams/queries/fetchOrganizationTeamsQuery";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// The organization's Teams tab: one page of teams at a time, sorted by name. Rust picks which: the ones
// the user is in, or every team with view_all_teams (owners always). So there is no permission to check here. Only the
// owner can create one: from the "+" in the native header (layout), or the empty state's button.
export default function OrganizationTeamsPage() {
    const { t } = useTranslation();

    // From context, not the URL: switching tabs carries no params (useCurrentOrganization).
    const organization = useCurrentOrganization();
    const organizationId = organization.id;

    // No search, filters or sort on this list: only pages.
    const { page, setPage } = usePagination();

    const teamsQuery = useQuery({
        queryKey: teamsQueryKeys.organizationTeamsPage(organizationId, page),
        queryFn: () => fetchOrganizationTeamsQuery(organizationId, page),
        placeholderData: keepPreviousData,
    });

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1">
            <LegendListOffset
                query={teamsQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("OrganizationTeamsPage.teamOne"),
                    other: t("OrganizationTeamsPage.teamOther"),
                }}
                ListHeaderComponent={<OrganizationTeamsHeader />}
                LoadingComponent={<OrganizationTeamsLoading />}
                EmptyComponent={<OrganizationTeamsEmpty query={teamsQuery} />}
                renderItem={({ item }) => <OrganizationTeamCard team={item} />}
                keyExtractor={(team) => team.id}
                recycleItems
            />
        </View>
    );
}
