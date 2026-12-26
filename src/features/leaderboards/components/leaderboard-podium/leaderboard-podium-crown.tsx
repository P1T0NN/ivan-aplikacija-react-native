// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import Animated, { useAnimatedStyle } from "react-native-reanimated";

// HOOKS
import { useSpringIn } from "@/hooks/useSpringIn";

// Tailwind's amber-400, like the gold medal.
const CROWN_COLOR = "#fbbf24";
// After the winner's place has risen.
const CROWN_DELAY_MS = 900;

// The crown over first place. It drops onto the avatar with a bounce, once the podium stands.
export function LeaderboardPodiumCrown() {
    const dropProgress = useSpringIn({ delay: CROWN_DELAY_MS, dampingRatio: 0.45 });

    const dropStyle = useAnimatedStyle(() => {
        const progress = dropProgress.get();

        return {
            opacity: Math.min(progress * 3, 1),
            transform: [
                { translateY: (1 - progress) * -24 },
                { rotate: `${(1 - progress) * -25}deg` },
                { scale: progress },
            ],
        };
    });

    return (
        <Animated.View style={dropStyle}>
            <SymbolView name={{ ios: "crown.fill", android: "crown" }} size={28} tintColor={CROWN_COLOR} />
        </Animated.View>
    );
}
