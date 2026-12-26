// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { Stack, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationTeamAddMembersCard } from "@/components/pages/(protected)/(organization)/teams/[teamId]/add-members/organization-team-add-members-card";
import { OrganizationTeamAddMembersEmpty } from "@/components/pages/(protected)/(organization)/teams/[teamId]/add-members/organization-team-add-members-empty";
import { OrganizationTeamAddMembersHeader } from "@/components/pages/(protected)/(organization)/teams/[teamId]/add-members/organization-team-add-members-header";
import { OrganizationTeamAddMembersLoading } from "@/components/pages/(protected)/(organization)/teams/[teamId]/add-members/loading/organization-team-add-members-loading";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchMembersNotInTeamQuery } from "@/features/teams/queries/fetchMembersNotInTeamQuery";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// UTILS
import { getErrorStatus } from "@/features/errors/utils/getErrorMessageKey";

// Pick who to add to a team: the organization's members who aren't in it yet, by name, one page at a time, with a
// search. "Add" adds one and the screen stays open to add more; "<" goes back to the team's members. Opened from the "+"
// there, which only the team's lead and the owner see.
export default function OrganizationTeamAddMembersPage() {
    const { t } = useTranslation();

    const { organizationId, teamId } = useLocalSearchParams<{
        organizationId: string;
        teamId: string;
    }>();

    const { page, setPage, search, setSearch, queryInput } = usePagination();

    const membersNotInTeamQuery = useQuery({
        queryKey: teamsQueryKeys.membersNotInTeamPage(organizationId, teamId, queryInput),
        queryFn: () => fetchMembersNotInTeamQuery(organizationId, teamId, queryInput),
        placeholderData: keepPreviousData,
    });

    // 403: the user isn't the team's lead (anymore) nor the owner. The "+" is already hidden from them; this is the
    // safety net if the screen is reached anyway (e.g. the lead changed while it was open).
    const isNotAllowed = getErrorStatus(membersNotInTeamQuery.error) === 403;

    const screenOptions = (
        <Stack.Screen options={{ title: t("OrganizationTeamAddMembersPage.title") }} />
    );

    if (isNotAllowed) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission
                    noPermissionTitle={t("OrganizationTeamAddMembersPage.noPermissionTitle")}
                    noPermissionDescription={t(
                        "OrganizationTeamAddMembersPage.noPermissionDescription",
                    )}
                />
            </>
        );
    }

    return (
        <View className="flex-1 bg-background">
            {screenOptions}

            {/* No recycleItems: each card owns its "Add" request, and a recycled card would carry a running one over to
            the next person, whose "Add" would then do nothing. */}
            <LegendListOffset
                query={membersNotInTeamQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("OrganizationTeamAddMembersPage.personOne"),
                    other: t("OrganizationTeamAddMembersPage.personOther"),
                }}
                ListHeaderComponent={
                    <OrganizationTeamAddMembersHeader
                        search={search}
                        onSearchChange={setSearch}
                    />
                }
                LoadingComponent={<OrganizationTeamAddMembersLoading />}
                EmptyComponent={
                    <OrganizationTeamAddMembersEmpty
                        query={membersNotInTeamQuery}
                        search={queryInput.search}
                    />
                }
                renderItem={({ item }) => <OrganizationTeamAddMembersCard member={item} />}
                keyExtractor={(member) => member.userId}
            />
        </View>
    );
}
