// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { useWindowDimensions, View } from "react-native";

// LIBRARIES
import Animated, {
    FadeIn,
    measure,
    useAnimatedReaction,
    useAnimatedRef,
    useSharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

// HOOKS
import { useHomeScrollOffset } from "@/components/pages/(protected)/(tabs)/index/home-scroll-view";

// TYPES
import type { ReactNode } from "react";

// How far down the screen its top has to be to start: 0 is the top, 1 the bottom.
const START_AT = 0.8;
const CARD_ENTERING = FadeIn.duration(250);

// Around a card that animates when it appears (a total that counts up, a podium that rises). On a long page that would be
// over before anyone scrolls to it, so this plays it once it's on screen.
// SYSTEM DESIGN: the card is there from the start, but invisible, and is made again with a new `key` when its turn comes. That
// renders it twice, but the page has its full height right away, so nothing jumps while scrolling.
export function HomePlayOnScroll({ children }: { children: ReactNode }) {
    const scrollOffset = useHomeScrollOffset();
    const { height: windowHeight } = useWindowDimensions();

    const [hasAppeared, setHasAppeared] = useState(false);

    const cardRef = useAnimatedRef<Animated.View>();
    const isLaidOut = useSharedValue(false);

    useAnimatedReaction(
        () => {
            if (hasAppeared || !isLaidOut.get()) return null;

            // Read, although it isn't used, so this runs again on every scroll.
            scrollOffset.get();

            return measure(cardRef)?.pageY ?? null;
        },
        (pageY) => {
            if (pageY !== null && pageY < windowHeight * START_AT) scheduleOnRN(setHasAppeared, true);
        },
    );

    const handleLayout = () => {
        isLaidOut.set(true);
    };

    return (
        <Animated.View ref={cardRef} onLayout={handleLayout}>
            {hasAppeared ? (
                <Animated.View key="shown" entering={CARD_ENTERING}>
                    {children}
                </Animated.View>
            ) : (
                <View key="waiting" className="opacity-0">
                    {children}
                </View>
            )}
        </Animated.View>
    );
}
