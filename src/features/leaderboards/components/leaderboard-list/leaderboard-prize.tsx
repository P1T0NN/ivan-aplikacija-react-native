// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";
import { useTranslation } from "react-i18next";
import Animated, { FadeInDown, useAnimatedStyle } from "react-native-reanimated";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useSpringIn } from "@/hooks/useSpringIn";

// UTILS
import { getLeaderboardPrize } from "@/features/leaderboards/utils/getLeaderboardPrize";

// TYPES
import type { Leaderboard, LeaderboardContenderType } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardPrizeProps = {
    leaderboard: Leaderboard;
    contenderType: LeaderboardContenderType;
};

// Who gets it. A team's prize goes to its lead.
const DESCRIPTION_KEYS = {
    member: {
        money: "LeaderboardsFeature.LeaderboardPrize.memberMoney",
        sales: "LeaderboardsFeature.LeaderboardPrize.memberSales",
    },
    team: {
        money: "LeaderboardsFeature.LeaderboardPrize.teamMoney",
        sales: "LeaderboardsFeature.LeaderboardPrize.teamSales",
    },
} as const;

const CARD_ENTERING = FadeInDown.delay(100).duration(400);

// What first place wins this month, and for what: the most money or the most sales. Nothing without a prize, or on a past
// month: Rust only sends the prize as it is now, and LeaderboardWinners shows the one that was won then.
// A purple card whose gift swings into place.
export function LeaderboardPrize({ leaderboard, contenderType }: LeaderboardPrizeProps) {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const swingProgress = useSpringIn({ delay: 500, dampingRatio: 0.3 });

    const swingStyle = useAnimatedStyle(() => {
        const progress = swingProgress.get();

        return { transform: [{ rotate: `${(1 - progress) * -40}deg` }] };
    });

    const prize = getLeaderboardPrize(leaderboard.rewards);
    const isCurrentMonth = leaderboard.month === leaderboard.currentMonth;

    if (prize === null || !isCurrentMonth) return null;

    return (
        <Animated.View entering={CARD_ENTERING}>
            <View className="flex-row items-center gap-4 rounded-3xl border border-primary/30 bg-primary/10 px-5 py-4">
                <Animated.View style={swingStyle}>
                    <View className="size-12 items-center justify-center rounded-2xl bg-primary">
                        <SymbolView name={{ ios: "gift.fill", android: "redeem" }} size={24} tintColor={theme.primaryForeground} />
                    </View>
                </Animated.View>

                <View className="flex-1 gap-0.5">
                    <Text variant="muted" className="text-xs font-semibold uppercase tracking-wide">
                        {t("LeaderboardsFeature.LeaderboardPrize.title")}
                    </Text>

                    <Text className="text-lg font-bold">{prize}</Text>

                    <Text variant="muted" className="text-xs">
                        {t(DESCRIPTION_KEYS[contenderType][leaderboard.metric])}
                    </Text>
                </View>
            </View>
        </Animated.View>
    );
}
