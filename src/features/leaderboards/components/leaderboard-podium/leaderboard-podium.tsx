// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { LeaderboardPodiumEmptyPlace } from "@/features/leaderboards/components/leaderboard-podium/leaderboard-podium-empty-place";
import { LeaderboardPodiumPlace } from "@/features/leaderboards/components/leaderboard-podium/leaderboard-podium-place";

// CONFIG
import { LEADERBOARD_PODIUM_PLACES } from "@/features/leaderboards/config";

// UTILS
import { getDaysUntil } from "@/utils/getDaysUntil";

// TYPES
import type {
    Leaderboard,
    LeaderboardContender,
    LeaderboardContenderType,
} from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardPodiumProps = {
    leaderboard: Leaderboard;
    // The best ones, at most three. Empty while nobody sold anything.
    contenders: LeaderboardContender[];
    // Everyone who is ranked: with only two there is no third place to show.
    contenderCount: number;
    contenderType: LeaderboardContenderType;
    // When the ranking was loaded, to count the days left from.
    loadedAt: number;
};

// Left to right, like a real podium: second, first, third.
const PLACE_ORDER = [1, 0, 2];

// The best three of the month on a podium that rises from the bottom of the card, third place first and the winner last.
// Places nobody has yet are dashed. On top: the days left, or that the month is over.
export function LeaderboardPodium({
    leaderboard,
    contenders,
    contenderCount,
    contenderType,
    loadedAt,
}: LeaderboardPodiumProps) {
    const { t } = useTranslation();

    const isCurrentMonth = leaderboard.month === leaderboard.currentMonth;
    const isEmpty = contenders.length === 0;

    const timeLabel = isCurrentMonth
        ? t("LeaderboardsFeature.LeaderboardPodium.daysLeft", {
              count: getDaysUntil(leaderboard.monthEnd, loadedAt),
          })
        : t("LeaderboardsFeature.LeaderboardPodium.finalRanking");
    const emptyLabel = isCurrentMonth
        ? t("LeaderboardsFeature.LeaderboardPodium.noSalesYet")
        : t("LeaderboardsFeature.LeaderboardPodium.noSales");

    const placeCount = Math.min(LEADERBOARD_PODIUM_PLACES, contenderCount);
    const shownPlaces = PLACE_ORDER.filter((placeIndex) => placeIndex < placeCount);

    return (
        // overflow-hidden: the places wait under the bottom edge before they rise.
        <View className="mx-5 mb-4 mt-1 gap-4 overflow-hidden rounded-3xl border border-border bg-muted/50 pt-4">
            <View className="self-center rounded-full bg-background px-3 py-1">
                <Text className="text-xs font-semibold">{timeLabel}</Text>
            </View>

            {isEmpty && (
                <Text variant="muted" className="px-6 text-center">
                    {emptyLabel}
                </Text>
            )}

            <View className="flex-row items-end justify-center gap-2 px-3">
                {shownPlaces.map((placeIndex) => {
                    const contender = contenders[placeIndex];

                    return contender ? (
                        <LeaderboardPodiumPlace
                            key={contender.id}
                            contender={contender}
                            metric={leaderboard.metric}
                        />
                    ) : (
                        <LeaderboardPodiumEmptyPlace
                            key={placeIndex}
                            rank={placeIndex + 1}
                            contenderType={contenderType}
                        />
                    );
                })}
            </View>
        </View>
    );
}
