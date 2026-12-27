// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";
import { useTranslation } from "react-i18next";
import Animated, { useAnimatedStyle } from "react-native-reanimated";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useSpringIn } from "@/hooks/useSpringIn";

// UTILS
import { cn } from "@/utils/cn";
import { formatMoney } from "@/utils/formatMoney";
import { formatMonthYear } from "@/utils/formatMonthYear";
import { parseIsoDay } from "@/utils/parseIsoDay";

// DATA
import { LEADERBOARD_MEDALS } from "@/features/leaderboards/data/leaderboardMedalsData";

// TYPES
import type { LeaderboardAward } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardAwardCardProps = {
    award: LeaderboardAward;
    // Another prize comes after this one.
    hasMoreAwards: boolean;
    onClose: () => void;
};

// After the card is there.
const TROPHY_DELAY_MS = 250;

// One won prize, by the user or by a team they lead: a trophy in the medal's color that bounces in, the place,
// leaderboard, month and organization, the prize if there was one, and the money or sales they won it with. The card
// itself springs in.
export function LeaderboardAwardCard({ award, hasMoreAwards, onClose }: LeaderboardAwardCardProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];

    const cardProgress = useSpringIn();
    const trophyProgress = useSpringIn({ delay: TROPHY_DELAY_MS, dampingRatio: 0.4 });

    const cardStyle = useAnimatedStyle(() => {
        const progress = cardProgress.get();

        return { opacity: Math.min(progress * 2, 1), transform: [{ scale: 0.8 + progress * 0.2 }] };
    });
    const trophyStyle = useAnimatedStyle(() => {
        const progress = trophyProgress.get();

        return { transform: [{ scale: progress }, { rotate: `${(1 - progress) * -30}deg` }] };
    });

    const medal = LEADERBOARD_MEDALS[award.place];

    // parseIsoDay first: "2026-12-01" on its own is still November in America.
    const monthLabel = formatMonthYear(parseIsoDay(award.month).toISOString(), i18n.language);
    const isTeamAward = award.teamName !== null;
    const titleLabel = isTeamAward
        ? t("LeaderboardsFeature.LeaderboardAwardCard.teamTitle", { teamName: award.teamName })
        : t("LeaderboardsFeature.LeaderboardAwardCard.title");

    const amountLabel = formatMoney(award.score, award.currency, i18n.language);
    const memberScoreLabel =
        award.metric === "money"
            ? t("LeaderboardsFeature.LeaderboardAwardCard.wonWithMoney", { amount: amountLabel })
            : t("LeaderboardsFeature.LeaderboardAwardCard.wonWithSales", { count: award.score });
    const teamScoreLabel =
        award.metric === "money"
            ? t("LeaderboardsFeature.LeaderboardAwardCard.teamWonWithMoney", { amount: amountLabel })
            : t("LeaderboardsFeature.LeaderboardAwardCard.teamWonWithSales", { count: award.score });
    const scoreLabel = isTeamAward ? teamScoreLabel : memberScoreLabel;
    const closeLabel = hasMoreAwards
        ? t("LeaderboardsFeature.LeaderboardAwardCard.nextPrize")
        : t("LeaderboardsFeature.LeaderboardAwardCard.close");

    return (
        <View className="w-full max-w-sm">
            <Animated.View style={cardStyle}>
                <View className="items-center gap-5 rounded-3xl border border-border bg-background px-6 pb-6 pt-8">
                    <Animated.View style={trophyStyle}>
                        <View
                            className={cn(
                                "size-24 items-center justify-center rounded-full bg-muted",
                                medal?.backgroundClass,
                            )}
                        >
                            <SymbolView
                                name={{ ios: "trophy.fill", android: "emoji_events" }}
                                size={48}
                                tintColor={theme.foreground}
                            />
                        </View>
                    </Animated.View>

                    <View className="w-full items-center gap-1">
                        <Text className="text-center text-3xl font-black tracking-tight">
                            {titleLabel}
                        </Text>

                        <Text className="text-center text-base font-semibold">
                            {t("LeaderboardsFeature.LeaderboardAwardCard.placeInLeaderboard", {
                                place: award.place,
                                name: award.leaderboardName,
                            })}
                        </Text>

                        <Text variant="muted" className="text-center">
                            {t("LeaderboardsFeature.LeaderboardAwardCard.monthAndOrganization", {
                                month: monthLabel,
                                organization: award.organizationName,
                            })}
                        </Text>
                    </View>

                    {award.prize !== null && (
                        <View className="w-full items-center gap-1 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-4">
                            <Text variant="muted" className="text-xs font-semibold uppercase tracking-wide">
                                {t("LeaderboardsFeature.LeaderboardAwardCard.yourPrize")}
                            </Text>

                            <Text className="text-center text-xl font-bold">{award.prize}</Text>
                        </View>
                    )}

                    <Text variant="muted" className="text-center">
                        {scoreLabel}
                    </Text>

                    <Button size="lg" className="w-full" onPress={onClose}>
                        <Text>{closeLabel}</Text>
                    </Button>
                </View>
            </Animated.View>
        </View>
    );
}
