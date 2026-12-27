// REACT IMPORTS
import { createContext, use } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import Animated, { useAnimatedRef, useScrollOffset } from "react-native-reanimated";
import { THEME } from "@/lib/theme";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { ReactNode } from "react";
import type { SharedValue } from "react-native-reanimated";

const HomeScrollOffsetContext = createContext<SharedValue<number> | null>(null);

// How far the app's Home is scrolled, in points, for what moves or starts with it.
export function useHomeScrollOffset() {
    const scrollOffset = use(HomeScrollOffsetContext);

    if (scrollOffset === null) throw new Error("useHomeScrollOffset is only for parts of the app's Home.");

    return scrollOffset;
}

// The scrolling page of the app's Home.
export function HomeScrollView({ children }: { children: ReactNode }) {
    const theme = THEME[useColorScheme()];

    const scrollRef = useAnimatedRef<Animated.ScrollView>();
    const scrollOffset = useScrollOffset(scrollRef);

    // Inline `style`: className doesn't work on Animated components.
    const scrollViewStyle = { flex: 1, backgroundColor: theme.background };

    return (
        // The scroll view must stay the screen's first native child: NativeTabs needs it.
        <Animated.ScrollView ref={scrollRef} style={scrollViewStyle} contentInsetAdjustmentBehavior="automatic">
            <HomeScrollOffsetContext value={scrollOffset}>
                <View className="gap-14 pb-12">{children}</View>
            </HomeScrollOffsetContext>
        </Animated.ScrollView>
    );
}
