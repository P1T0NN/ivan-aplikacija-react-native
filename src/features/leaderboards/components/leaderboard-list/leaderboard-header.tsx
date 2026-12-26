// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { LeaderboardPrize } from "@/features/leaderboards/components/leaderboard-list/leaderboard-prize";
import { LeaderboardWinners } from "@/features/leaderboards/components/leaderboard-list/leaderboard-winners";
import { LeaderboardYourPlaces } from "@/features/leaderboards/components/leaderboard-list/leaderboard-your-places";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type {
    LeaderboardContenderType,
    LeaderboardRowsPageResult,
} from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardHeaderProps = {
    query: Pick<UseQueryResult<LeaderboardRowsPageResult>, "data" | "isPlaceholderData">;
    contenderType: LeaderboardContenderType;
    // The picked month; null while none was picked, so the current one.
    month: string | null;
};

// Above a ranking: the user's own place (or their teams'), and this month's prize if there is one, or who won a finished
// month. LegendListOffset's summary row ("12 members", with the month button) follows, then the podium.
export function LeaderboardHeader({ query, contenderType, month }: LeaderboardHeaderProps) {
    if (query.data === undefined) return null;

    const { leaderboard, totalItems = 0, winners, yourContenders } = query.data;

    // Another page of the same month changes nothing here. Another month does: `query` still has the previous one's then
    // (keepPreviousData).
    const isLoadingMonth = query.isPlaceholderData && leaderboard.month !== (month ?? leaderboard.currentMonth);

    return (
        <View className="gap-3 px-5 pb-1 pt-4">
            <LeaderboardYourPlaces
                contenders={yourContenders}
                metric={leaderboard.metric}
                contenderCount={totalItems}
                isLoading={isLoadingMonth}
            />

            <LeaderboardPrize leaderboard={leaderboard} contenderType={contenderType} />

            {/* The key plays its animation again for another month. */}
            <LeaderboardWinners key={leaderboard.month} winners={winners} isLoading={isLoadingMonth} />
        </View>
    );
}
