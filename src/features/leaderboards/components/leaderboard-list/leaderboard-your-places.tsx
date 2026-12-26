// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import Animated, { FadeInDown } from "react-native-reanimated";

// COMPONENTS
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { LeaderboardContenderLink } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-link";

// HOOKS
import { useFormatLeaderboardScore } from "@/features/leaderboards/hooks/useFormatLeaderboardScore";

// TYPES
import type { LeaderboardContender, LeaderboardMetric } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardYourPlacesProps = {
    // The user themselves, or every team they're in, best first.
    contenders: LeaderboardContender[];
    metric: LeaderboardMetric;
    // Everyone who is ranked.
    contenderCount: number;
    // Another month is loading, and `contenders` are still from the one before.
    isLoading: boolean;
};

const CARD_ENTERING = FadeInDown.duration(400);

// The signed-in user's own place in the shown month, or those of their teams, also when they're on another page of the
// ranking: a strong card with "#4", out of how many, and the score. Nothing for someone who isn't ranked (the owner, a
// role with view_all_teams, someone without a team). Tapping a team opens it, for those who may (LeaderboardContenderLink).
export function LeaderboardYourPlaces({
    contenders,
    metric,
    contenderCount,
    isLoading,
}: LeaderboardYourPlacesProps) {
    const { t } = useTranslation();

    const formatScore = useFormatLeaderboardScore(metric);

    if (contenders.length === 0) return null;

    return (
        <Animated.View entering={CARD_ENTERING}>
            <View className="gap-4 rounded-3xl bg-primary px-5 py-4">
                {contenders.map((contender) => {
                    // Without any sales yet everybody would be number 1.
                    const hasScore = contender.score > 0;
                    const rankLabel = hasScore ? `#${contender.rank}` : "–";
                    const scoreLabel = hasScore
                        ? formatScore(contender.score)
                        : t("LeaderboardsFeature.LeaderboardYourPlaces.noSales");

                    const isTeam = contender.type === "team";
                    const titleLabel = isTeam ? contender.name : t("LeaderboardsFeature.LeaderboardYourPlaces.yourPlace");
                    const countLabel = isTeam
                        ? t("LeaderboardsFeature.LeaderboardYourPlaces.yourTeamOfTeams", { count: contenderCount })
                        : t("LeaderboardsFeature.LeaderboardYourPlaces.ofMembers", { count: contenderCount });

                    return (
                        <LeaderboardContenderLink
                            key={contender.id}
                            contender={contender}
                            className="min-h-12 flex-row items-center gap-4"
                        >
                            {isLoading ? (
                                <Skeleton className="h-9 w-14 bg-primary-foreground/20" />
                            ) : (
                                <Text className="text-4xl font-black tracking-tight text-primary-foreground">
                                    {rankLabel}
                                </Text>
                            )}

                            <View className="flex-1">
                                <Text
                                    className="text-base font-semibold text-primary-foreground"
                                    numberOfLines={1}
                                >
                                    {titleLabel}
                                </Text>
                                <Text className="text-sm text-primary-foreground/70">{countLabel}</Text>
                            </View>

                            {isLoading ? (
                                <Skeleton className="h-6 w-20 bg-primary-foreground/20" />
                            ) : (
                                <Text className="text-lg font-bold tabular-nums text-primary-foreground">
                                    {scoreLabel}
                                </Text>
                            )}
                        </LeaderboardContenderLink>
                    );
                })}
            </View>
        </Animated.View>
    );
}
