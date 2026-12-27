// REACT IMPORTS
import { useEffect } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import Animated, {
    Easing,
    interpolate,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

// COMPONENTS
import { Text } from "@/components/ui/text";

const FLY_DURATION_MS = 1000;
// From the buttons up to the total in the card above them.
const FLY_DISTANCE = 270;

// "+$120.00" that pops up over the buttons, flies up to the total and fades out. Plays once, when it appears.
export function HomeSalePadFlyingAmount({ amountLabel }: { amountLabel: string }) {
    const isMotionReduced = useReducedMotion();

    // 0 is over the buttons, 1 is gone.
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.set(withTiming(1, { duration: FLY_DURATION_MS, easing: Easing.inOut(Easing.quad) }));
    }, [progress]);

    const flyStyle = useAnimatedStyle(() => ({
        opacity: interpolate(progress.get(), [0, 0.12, 0.65, 1], [0, 1, 1, 0]),
        transform: [
            { translateY: interpolate(progress.get(), [0, 1], [0, -FLY_DISTANCE]) },
            { scale: interpolate(progress.get(), [0, 0.2, 1], [0.7, 1.15, 0.9]) },
        ],
    }));

    // The total still counts up, so nothing is missed.
    if (isMotionReduced) return null;

    return (
        <Animated.View style={flyStyle}>
            <View className="rounded-full bg-foreground px-4 py-1.5">
                <Text className="text-xl font-extrabold text-background">{amountLabel}</Text>
            </View>
        </Animated.View>
    );
}
