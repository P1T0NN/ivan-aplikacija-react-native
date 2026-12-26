// REACT NATIVE IMPORTS
import { Platform, View } from "react-native";

// EXPO IMPORTS
import { Stack, router } from "expo-router";
import EditIcon from "@expo/material-symbols/edit.xml";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LeaderboardList } from "@/features/leaderboards/components/leaderboard-list/leaderboard-list";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchOrganizationLeaderboardQuery } from "@/features/leaderboards/queries/fetchOrganizationLeaderboardQuery";
import { leaderboardsQueryKeys } from "@/features/leaderboards/data/leaderboardsQueryKeysData";

// DATA
import { DEFAULT_LEADERBOARD_FILTERS } from "@/features/leaderboards/data/leaderboardsOptionsData";

// UTILS
import { toLeaderboardRowsPage } from "@/features/leaderboards/utils/toLeaderboardRowsPage";

// The organization's teams ranked by what was sold for them in one month (the current one at first), by money or by number
// of sales, whichever the leaderboard is set to ("Edit leaderboard"). Its prize goes to the lead of the winning team. Looks
// like a team's leaderboard (LeaderboardList). Opened from the card on the organization's Home. Every member may see it,
// also teams they can't open. Only the owner gets "Edit" in the native header.
export default function OrganizationLeaderboardPage() {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const { page, setPage, filters, setFilters, queryInput } = usePagination({
        filters: DEFAULT_LEADERBOARD_FILTERS,
    });

    const organizationLeaderboardQuery = useQuery({
        queryKey: leaderboardsQueryKeys.organizationLeaderboardPage(organizationId, queryInput),
        queryFn: () => fetchOrganizationLeaderboardQuery(organizationId, queryInput),
        placeholderData: keepPreviousData,
        select: toLeaderboardRowsPage,
    });

    const leaderboard = organizationLeaderboardQuery.data?.leaderboard;
    // Rust says so with the ranking. False while loading.
    const canEditLeaderboard = organizationLeaderboardQuery.data?.canEditLeaderboard ?? false;

    // iOS shows the word "Edit", its convention for this button; Android's header only renders images, so a pencil.
    const editIcon = Platform.OS === "android" ? EditIcon : undefined;

    const titleLabel = leaderboard
        ? t("OrganizationLeaderboardPage.title", { name: leaderboard.name })
        : t("OrganizationLeaderboardPage.titleWithoutName");

    const handleMonthChange = (month: string) => {
        setFilters({ month });
    };

    const handleEditLeaderboard = () => {
        router.push({
            pathname: "/[organizationId]/leaderboard/edit-leaderboard",
            params: { organizationId },
        });
    };

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen options={{ title: titleLabel }} />

            {canEditLeaderboard && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={editIcon}
                        accessibilityLabel={t("OrganizationLeaderboardPage.editLeaderboard")}
                        onPress={handleEditLeaderboard}
                    >
                        {t("OrganizationLeaderboardPage.edit")}
                    </Stack.Toolbar.Button>
                </Stack.Toolbar>
            )}

            <LeaderboardList
                query={organizationLeaderboardQuery}
                contenderType="team"
                page={page}
                onPageChange={setPage}
                month={filters.month}
                onMonthChange={handleMonthChange}
            />
        </View>
    );
}
