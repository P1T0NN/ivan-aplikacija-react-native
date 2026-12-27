// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";
import { useTranslation } from "react-i18next";
import Animated, { FadeInDown } from "react-native-reanimated";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { LeaderboardWinnerRow } from "@/features/leaderboards/components/leaderboard-list/leaderboard-winner-row";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { LeaderboardWinner } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardWinnersProps = {
    winners: LeaderboardWinner[];
    // Another month is loading, and `winners` are still from the one before.
    isLoading: boolean;
};

const CARD_ENTERING = FadeInDown.delay(100).duration(400);

// Who won a finished month and what they got, on a purple card where the current month shows its prize. Everyone tied for
// a place won it. Nothing for the current month, or when nobody won.
export function LeaderboardWinners({ winners, isLoading }: LeaderboardWinnersProps) {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    if (winners.length === 0) return null;

    return (
        <Animated.View entering={CARD_ENTERING}>
            <View
                className={cn(
                    "gap-4 rounded-3xl border border-primary/30 bg-primary/10 px-5 py-4",
                    isLoading && "opacity-50",
                )}
            >
                <View className="flex-row items-center gap-2">
                    <SymbolView name={{ ios: "trophy.fill", android: "emoji_events" }} size={18} tintColor={theme.primary} />

                    <Text variant="muted" className="text-xs font-semibold uppercase tracking-wide">
                        {t("LeaderboardsFeature.LeaderboardWinners.title", { count: winners.length })}
                    </Text>
                </View>

                {winners.map((winner) => (
                    <LeaderboardWinnerRow key={winner.id} winner={winner} />
                ))}
            </View>
        </Animated.View>
    );
}
