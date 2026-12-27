// REACT IMPORTS
import { useEffect, useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import Animated, { useAnimatedStyle, useReducedMotion } from "react-native-reanimated";

// COMPONENTS
import { LogoSvg } from "@/components/ui/custom-components/logo/logo-svg";

// HOOKS
import { useHomeScrollOffset } from "@/components/pages/(protected)/(tabs)/index/home-scroll-view";

// The splash screen still covers the page before this.
const DRAW_DELAY_MS = 500;
const LOGO_SIZE = 340;

// The very large logo on the app's Home. It draws itself once, and turns slowly while the page is scrolled. Placed in HomeHero's
// background, which starts 600 above the page.
export function HomeHeroLogo() {
    const scrollOffset = useHomeScrollOffset();
    const isMotionReduced = useReducedMotion();

    const [isShown, setIsShown] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => setIsShown(true), DRAW_DELAY_MS);

        return () => clearTimeout(timeout);
    }, []);

    const scrollStyle = useAnimatedStyle(() => {
        const offset = isMotionReduced ? 0 : scrollOffset.get();

        return { transform: [{ rotate: `${offset * 0.08}deg` }] };
    });

    return (
        <View
            pointerEvents="none"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            className="absolute -right-20 top-[540px]"
        >
            <Animated.View style={scrollStyle}>{isShown && <LogoSvg size={LOGO_SIZE} animation />}</Animated.View>
        </View>
    );
}
