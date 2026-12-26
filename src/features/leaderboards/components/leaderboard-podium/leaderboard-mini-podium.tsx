// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import Animated, { useAnimatedStyle } from "react-native-reanimated";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useSpringIn } from "@/hooks/useSpringIn";

// DATA
import { LEADERBOARD_MEDALS } from "@/features/leaderboards/data/leaderboardMedalsData";

// UTILS
import { cn } from "@/utils/cn";

// Left to right, like the real podium: second, first, third.
const BLOCKS = [
    { rank: 2, heightClass: "h-14" },
    { rank: 1, heightClass: "h-20" },
    { rank: 3, heightClass: "h-11" },
];

// How far down it starts, in points: more than its height, so it's out of sight.
const RISE_DISTANCE = 120;

// A small drawing of the podium for a card that opens a leaderboard: gold, silver and bronze blocks with a trophy on top,
// which rise once. Only decoration, so it shows nobody and is hidden from screen readers. Put it at the bottom of a card
// with overflow-hidden, where it waits under the edge.
export function LeaderboardMiniPodium() {
    const riseProgress = useSpringIn({ delay: 300 });

    const riseStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: (1 - riseProgress.get()) * RISE_DISTANCE }],
    }));

    return (
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" className="self-end">
            <Animated.View style={riseStyle}>
                {/* -mb-4: reaches under the card's bottom edge, so no gap shows there while it bounces. */}
                <View className="-mb-4 flex-row items-end gap-1">
                    {BLOCKS.map(({ rank, heightClass }) => (
                        <View key={rank} className="items-center gap-1">
                            {rank === 1 && (
                                <SymbolView
                                    name={{ ios: "trophy.fill", android: "emoji_events" }}
                                    size={22}
                                    tintColor="#fbbf24"
                                />
                            )}

                            <View
                                className={cn(
                                    "w-9 items-center rounded-t-lg pt-1",
                                    heightClass,
                                    LEADERBOARD_MEDALS[rank]?.backgroundClass,
                                )}
                            >
                                <Text className="text-base font-black text-black">{rank}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </Animated.View>
        </View>
    );
}
