// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import Animated, { FadeInDown } from "react-native-reanimated";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { LeaderboardContenderAvatar } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-avatar";
import { LeaderboardContenderLink } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-link";
import { LeaderboardContenderYoursBadge } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-yours-badge";

// HOOKS
import { useFormatLeaderboardScore } from "@/features/leaderboards/hooks/useFormatLeaderboardScore";

// DATA
import { LEADERBOARD_MEDALS } from "@/features/leaderboards/data/leaderboardMedalsData";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { LeaderboardContender, LeaderboardMetric } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardContenderCardProps = {
    contender: LeaderboardContender;
    // What the leaderboard ranks by.
    metric: LeaderboardMetric;
    // Where it is in the list, so the cards come in one after another.
    index: number;
};

// One per card that fits on the screen at first. The ones after them just show: nobody should wait for them while scrolling.
const CARD_ENTERINGS = Array.from({ length: 8 }, (_, index) =>
    FadeInDown.delay(200 + index * 60).duration(350),
);

// One member or team under the podium: their place (a medal when tied for one of the first three, "–" without any sales),
// avatar, name (with "You" or "Your team" above it, so a long name never hides it) and score.
// Tapping a team opens it, for those who may (LeaderboardContenderLink).
export function LeaderboardContenderCard({
    contender,
    metric,
    index,
}: LeaderboardContenderCardProps) {
    const formatScore = useFormatLeaderboardScore(metric);

    // Without any sales yet everybody would be number 1.
    const hasScore = contender.score > 0;
    const rankLabel = hasScore ? String(contender.rank) : "–";
    const medal = hasScore ? LEADERBOARD_MEDALS[contender.rank] : undefined;

    return (
        <Animated.View entering={CARD_ENTERINGS[index]}>
            <LeaderboardContenderLink
                contender={contender}
                className={cn(
                    "mx-5 mb-2 flex-row items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3",
                    contender.isYours && "border-primary bg-muted",
                )}
            >
                {/* min-w, not w: a three-digit place, or a large phone font, needs more. */}
                <View
                    className={cn(
                        "h-8 min-w-8 items-center justify-center rounded-full px-1",
                        medal?.backgroundClass,
                    )}
                >
                    <Text className={cn("text-base font-bold text-muted-foreground", medal && "text-foreground")}>
                        {rankLabel}
                    </Text>
                </View>

                <LeaderboardContenderAvatar contender={contender} />

                <View className="flex-1 items-start gap-0.5">
                    <LeaderboardContenderYoursBadge contender={contender} />

                    <Text className="text-base font-semibold" numberOfLines={1}>
                        {contender.name}
                    </Text>
                </View>

                <Text className={cn("text-base font-bold tabular-nums", !hasScore && "text-muted-foreground")}>
                    {formatScore(contender.score)}
                </Text>
            </LeaderboardContenderLink>
        </Animated.View>
    );
}
