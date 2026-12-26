// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import Animated, { useAnimatedStyle } from "react-native-reanimated";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { LeaderboardContenderAvatar } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-avatar";
import { LeaderboardContenderLink } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-link";
import { LeaderboardContenderYoursBadge } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-yours-badge";
import { LeaderboardPodiumCrown } from "@/features/leaderboards/components/leaderboard-podium/leaderboard-podium-crown";

// HOOKS
import { useCountUp } from "@/hooks/useCountUp";
import { useFormatLeaderboardScore } from "@/features/leaderboards/hooks/useFormatLeaderboardScore";
import { useSpringIn } from "@/hooks/useSpringIn";

// DATA
import { LEADERBOARD_MEDALS } from "@/features/leaderboards/data/leaderboardMedalsData";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { LeaderboardContender, LeaderboardMetric } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardPodiumPlaceProps = {
    contender: LeaderboardContender;
    // What the leaderboard ranks by.
    metric: LeaderboardMetric;
};

// The better the place, the higher its block. By rank, so those who are tied stand equally high.
const BLOCK_HEIGHT_CLASSES: Record<number, string> = { 1: "h-36", 2: "h-28", 3: "h-24" };

// How far down a place starts, in points: more than the tallest one, so it's out of sight.
const RISE_DISTANCE = 300;
// Between one place and the next.
const RISE_STEP_MS = 180;

// One winner on the podium: avatar with a ring in their medal's color (a crown over first place), name (with "You" or "Your
// team" above it), score, and the block they stand on. All of it rises together, while the score counts up.
// Tapping a team opens it, for those who may (LeaderboardContenderLink).
export function LeaderboardPodiumPlace({
    contender,
    metric,
}: LeaderboardPodiumPlaceProps) {
    const { t } = useTranslation();

    const formatScore = useFormatLeaderboardScore(metric);

    // Third place first, the winner last.
    const riseDelay = (3 - contender.rank) * RISE_STEP_MS;
    const riseProgress = useSpringIn({ delay: riseDelay });
    const shownScore = useCountUp(contender.score, riseDelay);

    const riseStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: (1 - riseProgress.get()) * RISE_DISTANCE }],
    }));

    const isWinner = contender.rank === 1;
    const avatarSize = isWinner ? "large" : "default";
    // Follows the avatar's corners: people are round, teams square with a radius per size.
    const teamRingClass = isWinner ? "rounded-[21px]" : "rounded-[17px]";
    const ringClass = contender.type === "team" ? teamRingClass : "rounded-full";
    const medal = LEADERBOARD_MEDALS[contender.rank];

    return (
        <LeaderboardContenderLink
            contender={contender}
            accessibilityLabel={t("LeaderboardsFeature.LeaderboardPodiumPlace.place", {
                rank: contender.rank,
                name: contender.name,
                score: formatScore(contender.score),
            })}
            className="max-w-36 flex-1"
        >
            <Animated.View style={riseStyle}>
                <View className="items-center">
                    {isWinner && <LeaderboardPodiumCrown />}

                    <View className={cn("border-[3px] p-0.5", ringClass, medal?.borderClass)}>
                        <LeaderboardContenderAvatar contender={contender} size={avatarSize} />
                    </View>

                    <View className="mb-3 mt-2 w-full items-center gap-0.5">
                        <LeaderboardContenderYoursBadge contender={contender} />

                        <Text className="text-center text-sm font-semibold" numberOfLines={1}>
                            {contender.name}
                        </Text>

                        <Text
                            className="text-center text-base font-extrabold tabular-nums"
                            numberOfLines={1}
                            adjustsFontSizeToFit
                        >
                            {formatScore(shownScore)}
                        </Text>
                    </View>

                    {/* -mb-6: reaches under the card's bottom edge, so no gap shows there while it bounces. */}
                    <View
                        className={cn(
                            "-mb-6 w-full items-center rounded-t-2xl pt-3",
                            BLOCK_HEIGHT_CLASSES[contender.rank],
                            medal?.backgroundClass,
                        )}
                    >
                        <Text className="text-4xl font-black text-black">{contender.rank}</Text>
                    </View>
                </View>
            </Animated.View>
        </LeaderboardContenderLink>
    );
}
