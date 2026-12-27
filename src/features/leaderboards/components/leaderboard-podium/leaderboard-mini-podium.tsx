// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";
import Animated, { useAnimatedStyle } from "react-native-reanimated";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useSpringIn } from "@/hooks/useSpringIn";

// UTILS
import { cn } from "@/utils/cn";

// Left to right, like the real podium: second, first, third.
const BLOCKS = [
    { rank: 2, blockClass: "h-14 bg-primary/40", rankClass: "text-foreground" },
    { rank: 1, blockClass: "h-20 bg-primary", rankClass: "text-primary-foreground" },
    { rank: 3, blockClass: "h-11 bg-primary/25", rankClass: "text-foreground" },
];

// How far down it starts, in points: more than its height, so it's out of sight.
const RISE_DISTANCE = 120;

// A small drawing of the podium for a card that opens a leaderboard: purple blocks, the winner's the strongest, with a trophy on top,
// which rise once. Only decoration, so it shows nobody and is hidden from screen readers. Put it at the bottom of a card
// with overflow-hidden, where it waits under the edge.
export function LeaderboardMiniPodium() {
    const theme = THEME[useColorScheme()];
    const riseProgress = useSpringIn({ delay: 300 });

    const riseStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: (1 - riseProgress.get()) * RISE_DISTANCE }],
    }));

    return (
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" className="self-end">
            <Animated.View style={riseStyle}>
                {/* -mb-4: reaches under the card's bottom edge, so no gap shows there while it bounces. */}
                <View className="-mb-4 flex-row items-end gap-1">
                    {BLOCKS.map(({ rank, blockClass, rankClass }) => (
                        <View key={rank} className="items-center gap-1">
                            {rank === 1 && (
                                <SymbolView
                                    name={{ ios: "trophy.fill", android: "emoji_events" }}
                                    size={22}
                                    tintColor={theme.primary}
                                />
                            )}

                            <View className={cn("w-9 items-center rounded-t-lg pt-1", blockClass)}>
                                <Text className={cn("text-base font-black", rankClass)}>{rank}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </Animated.View>
        </View>
    );
}
