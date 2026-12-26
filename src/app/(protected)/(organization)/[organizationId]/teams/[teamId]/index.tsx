// REACT NATIVE IMPORTS
import { Platform, ScrollView, View } from "react-native";

// EXPO IMPORTS
import { Stack, router, useLocalSearchParams } from "expo-router";
import EditIcon from "@expo/material-symbols/edit.xml";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationTeamHero } from "@/components/pages/(protected)/(organization)/teams/[teamId]/index/organization-team-hero";
import { OrganizationTeamLeaderboardCard } from "@/components/pages/(protected)/(organization)/teams/[teamId]/index/organization-team-leaderboard-card";
import { OrganizationTeamLinks } from "@/components/pages/(protected)/(organization)/teams/[teamId]/index/organization-team-links";
import { OrganizationTeamLoading } from "@/components/pages/(protected)/(organization)/teams/[teamId]/index/loading/organization-team-loading";
import { OrganizationTeamSalesCard } from "@/components/pages/(protected)/(organization)/teams/[teamId]/index/organization-team-sales-card";
import { OrganizationTeamNotFound } from "@/components/pages/(protected)/(organization)/teams/[teamId]/index/organization-team-not-found";

// QUERIES
import { fetchTeamQuery } from "@/features/teams/queries/fetchTeamQuery";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// UTILS
import { getErrorStatus } from "@/features/errors/utils/getErrorMessageKey";

// One team, opened from its card on the organization's Teams tab, or right after creating it: what it is (hero),
// its sales of the last 30 days (only for who may see them), a card that opens its leaderboard, and a row that opens its
// members (pages of their own, so they're only loaded there). Rust decides who
// may see it (its members, and roles with view_all_teams): for anyone else it answers 404, as if there were no such team.
// The team's lead and the owner get "Edit" in the native header. Last, a row that opens "Team settings", where
// the team can be left or deleted.
// Pushed over the organization (see app/(protected)/_layout.tsx), so "<" goes back to the teams list. Opened by its URL,
// so both ids come as route params.
export default function OrganizationTeamPage() {
    const { t } = useTranslation();

    const { organizationId, teamId } = useLocalSearchParams<{
        organizationId: string;
        teamId: string;
    }>();

    const teamQuery = useQuery({
        queryKey: teamsQueryKeys.team(organizationId, teamId),
        queryFn: () => fetchTeamQuery(organizationId, teamId),
    });
    const team = teamQuery.data;

    // 404: the team was deleted, or the user may not see it (anymore). A retry wouldn't help, so it gets its own state.
    const isTeamGone = getErrorStatus(teamQuery.error) === 404;
    const hasFailedToLoad = teamQuery.isError && !isTeamGone && team === undefined;
    const canEditTeam = team !== undefined && !isTeamGone && team.canManageTeam;

    // iOS shows the word "Edit", its convention for this button; Android's header only renders images, so a pencil.
    const editIcon = Platform.OS === "android" ? EditIcon : undefined;

    const handleEditTeam = () => {
        router.push({
            pathname: "/[organizationId]/teams/[teamId]/edit-team",
            params: { organizationId, teamId },
        });
    };

    return (
        <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            className="flex-1 bg-background"
            contentContainerClassName="pb-10"
        >
            {canEditTeam && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={editIcon}
                        accessibilityLabel={t("OrganizationTeamPage.editTeam")}
                        onPress={handleEditTeam}
                    >
                        {t("OrganizationTeamPage.edit")}
                    </Stack.Toolbar.Button>
                </Stack.Toolbar>
            )}

            {teamQuery.isPending && <OrganizationTeamLoading />}

            {isTeamGone && <OrganizationTeamNotFound />}

            {hasFailedToLoad && <ErrorComponent query={teamQuery} className="pt-24" />}

            {team && !isTeamGone && (
                <View className="gap-6 p-6">
                    <OrganizationTeamHero team={team} />
                    <OrganizationTeamSalesCard team={team} />
                    <OrganizationTeamLeaderboardCard team={team} />
                    <OrganizationTeamLinks team={team} />
                </View>
            )}
        </ScrollView>
    );
}
