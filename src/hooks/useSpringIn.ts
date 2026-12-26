// REACT IMPORTS
import { useEffect } from "react";

// LIBRARIES
import { useSharedValue, withDelay, withSpring } from "react-native-reanimated";

type UseSpringInOptions = {
    // Milliseconds before it starts, to let several things follow each other.
    delay?: number;
    // 1 stops without bouncing; lower bounces more.
    dampingRatio?: number;
};

// A shared value that springs from 0 to 1 once, when the component appears, for useAnimatedStyle. With a bounce it goes a
// bit over 1 on the way. With "Reduce motion" on in the phone's settings it's 1 right away (Reanimated does that itself).
export function useSpringIn({ delay = 0, dampingRatio = 0.7 }: UseSpringInOptions = {}) {
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.set(withDelay(delay, withSpring(1, { duration: 700, dampingRatio })));
    }, [progress, delay, dampingRatio]);

    return progress;
}
