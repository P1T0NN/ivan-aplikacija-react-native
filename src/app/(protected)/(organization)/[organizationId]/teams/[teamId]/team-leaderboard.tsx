// REACT NATIVE IMPORTS
import { Platform, View } from "react-native";

// EXPO IMPORTS
import { Stack, router, useLocalSearchParams } from "expo-router";
import EditIcon from "@expo/material-symbols/edit.xml";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LeaderboardList } from "@/features/leaderboards/components/leaderboard-list/leaderboard-list";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchTeamLeaderboardQuery } from "@/features/leaderboards/queries/fetchTeamLeaderboardQuery";
import { leaderboardsQueryKeys } from "@/features/leaderboards/data/leaderboardsQueryKeysData";

// DATA
import { DEFAULT_LEADERBOARD_FILTERS } from "@/features/leaderboards/data/leaderboardsOptionsData";

// UTILS
import { toLeaderboardRowsPage } from "@/features/leaderboards/utils/toLeaderboardRowsPage";

// A team's members ranked by what they sold for the team in one month (the current one at first), by money or by number of
// sales, whichever the leaderboard is set to ("Edit leaderboard"). What's on it: LeaderboardList. Opened from "Check Team
// Leaderboard" on the team's page. The team's lead and the owner get "Edit" in the native header. Rust decides who may see
// it, the same people as the team, and answers 404 to anyone else. Opened by its URL, so both ids come as route params.
export default function OrganizationTeamLeaderboardPage() {
    const { t } = useTranslation();

    const { organizationId, teamId } = useLocalSearchParams<{
        organizationId: string;
        teamId: string;
    }>();

    const { page, setPage, filters, setFilters, queryInput } = usePagination({
        filters: DEFAULT_LEADERBOARD_FILTERS,
    });

    const teamLeaderboardQuery = useQuery({
        queryKey: leaderboardsQueryKeys.teamLeaderboardPage(organizationId, teamId, queryInput),
        queryFn: () => fetchTeamLeaderboardQuery(organizationId, teamId, queryInput),
        placeholderData: keepPreviousData,
        select: toLeaderboardRowsPage,
    });

    const leaderboard = teamLeaderboardQuery.data?.leaderboard;
    // Rust says so with the ranking. False while loading.
    const canEditLeaderboard = teamLeaderboardQuery.data?.canEditLeaderboard ?? false;

    // iOS shows the word "Edit", its convention for this button; Android's header only renders images, so a pencil.
    const editIcon = Platform.OS === "android" ? EditIcon : undefined;

    const titleLabel = leaderboard
        ? t("OrganizationTeamLeaderboardPage.title", { name: leaderboard.name })
        : t("OrganizationTeamLeaderboardPage.titleWithoutName");

    const handleMonthChange = (month: string) => {
        setFilters({ month });
    };

    const handleEditLeaderboard = () => {
        router.push({
            pathname: "/[organizationId]/teams/[teamId]/edit-leaderboard",
            params: { organizationId, teamId },
        });
    };

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen options={{ title: titleLabel }} />

            {canEditLeaderboard && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={editIcon}
                        accessibilityLabel={t("OrganizationTeamLeaderboardPage.editLeaderboard")}
                        onPress={handleEditLeaderboard}
                    >
                        {t("OrganizationTeamLeaderboardPage.edit")}
                    </Stack.Toolbar.Button>
                </Stack.Toolbar>
            )}

            <LeaderboardList
                query={teamLeaderboardQuery}
                contenderType="member"
                page={page}
                onPageChange={setPage}
                month={filters.month}
                onMonthChange={handleMonthChange}
            />
        </View>
    );
}
