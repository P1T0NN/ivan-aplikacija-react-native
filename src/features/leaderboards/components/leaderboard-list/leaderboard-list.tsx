// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { LeaderboardContenderCard } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-card";
import { LeaderboardEmpty } from "@/features/leaderboards/components/leaderboard-list/leaderboard-empty";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-list/leaderboard-header";
import { LeaderboardLoading } from "@/features/leaderboards/components/leaderboard-list/loading/leaderboard-loading";
import { LeaderboardMonthButton } from "@/features/leaderboards/components/leaderboard-list/leaderboard-month-button";
import { LeaderboardPodium } from "@/features/leaderboards/components/leaderboard-podium/leaderboard-podium";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type {
    LeaderboardContenderType,
    LeaderboardRow,
    LeaderboardRowsPageResult,
} from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardListProps = {
    // With toLeaderboardRowsPage as its `select`.
    query: UseQueryResult<LeaderboardRowsPageResult>;
    // Who is ranked: a team's members, or an organization's teams.
    contenderType: LeaderboardContenderType;
    page: number;
    onPageChange: (page: number) => void;
    // The picked month; null while none was picked, so the current one.
    month: string | null;
    onMonthChange: (month: string) => void;
};

// Everything on a leaderboard's page under its native header, the same for a team's and the organization's: the user's own
// place and the prize (or a past month's winners), the best three on a podium, and everyone else under it, one page at a
// time, for the picked month.
export function LeaderboardList({
    query,
    contenderType,
    page,
    onPageChange,
    month,
    onMonthChange,
}: LeaderboardListProps) {
    const { t } = useTranslation();

    const leaderboard = query.data?.leaderboard;
    const contenderCount = query.data?.totalItems ?? 0;

    const itemLabel =
        contenderType === "team"
            ? { one: t("LeaderboardsFeature.LeaderboardList.teamOne"), other: t("LeaderboardsFeature.LeaderboardList.teamOther") }
            : { one: t("LeaderboardsFeature.LeaderboardList.memberOne"), other: t("LeaderboardsFeature.LeaderboardList.memberOther") };

    // The month is in the podium's key, so it rises again for another month, but not after a refresh.
    const getRowKey = (row: LeaderboardRow) =>
        row.type === "podium" ? `podium-${leaderboard?.month}` : row.contender.id;

    const renderRow = ({ item, index }: { item: LeaderboardRow; index: number }) => {
        // Never while there are rows: they come together.
        if (leaderboard === undefined) return null;

        if (item.type === "podium") {
            return (
                <LeaderboardPodium
                    leaderboard={leaderboard}
                    contenders={item.contenders}
                    contenderCount={contenderCount}
                    contenderType={contenderType}
                    loadedAt={query.dataUpdatedAt}
                />
            );
        }

        return <LeaderboardContenderCard contender={item.contender} metric={leaderboard.metric} index={index} />;
    };

    return (
        <LegendListOffset
            query={query}
            page={page}
            onPageChange={onPageChange}
            itemLabel={itemLabel}
            ListHeaderComponent={<LeaderboardHeader query={query} contenderType={contenderType} month={month} />}
            summaryAction={
                leaderboard && (
                    <LeaderboardMonthButton leaderboard={leaderboard} month={month} onMonthChange={onMonthChange} />
                )
            }
            LoadingComponent={<LeaderboardLoading hasPodium={page === 1} contenderType={contenderType} />}
            EmptyComponent={<LeaderboardEmpty query={query} contenderType={contenderType} />}
            renderItem={renderRow}
            // No recycleItems: the podium and the cards animate when they appear.
            keyExtractor={getRowKey}
        />
    );
}
