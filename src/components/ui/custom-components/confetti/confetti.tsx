// REACT IMPORTS
import { useEffect } from "react";

// REACT NATIVE IMPORTS
import { View, useWindowDimensions } from "react-native";

// LIBRARIES
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import { THEME } from "@/lib/theme";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// Which of the theme's colors the pieces have.
const PIECE_COLOR_KEYS = ["primary", "chart1", "chart2", "chart3", "rank1"] as const;

type ConfettiPiece = {
    // From the left, as a part of the screen's width.
    left: number;
    size: number;
    colorKey: (typeof PIECE_COLOR_KEYS)[number];
    delay: number;
    duration: number;
    // How far it moves sideways while falling, in points.
    drift: number;
    // How many degrees it turns while falling.
    turn: number;
};

const PIECE_COUNT = 40;

// Random once, when the app starts: rendering has to give the same result every time.
const PIECES: ConfettiPiece[] = Array.from({ length: PIECE_COUNT }, (_, index) => ({
    left: Math.random(),
    size: 7 + Math.random() * 6,
    colorKey: PIECE_COLOR_KEYS[index % PIECE_COLOR_KEYS.length],
    delay: Math.random() * 900,
    duration: 2200 + Math.random() * 1600,
    drift: (Math.random() - 0.5) * 120,
    turn: 360 + Math.random() * 720,
}));

// Confetti that falls once over its whole parent, and doesn't block touches. With "Reduce motion" on in the phone's
// settings there is none. A new `key` plays it again.
export function Confetti() {
    return (
        <View
            pointerEvents="none"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            className="absolute inset-0 overflow-hidden"
        >
            {PIECES.map((piece, index) => (
                <ConfettiPieceView key={index} piece={piece} />
            ))}
        </View>
    );
}

// One falling piece. It starts just above the screen and has faded out by the bottom.
function ConfettiPieceView({ piece }: { piece: ConfettiPiece }) {
    const { width, height } = useWindowDimensions();
    const theme = THEME[useColorScheme()];

    const progress = useSharedValue(0);

    useEffect(() => {
        // Reduced motion skips to the end, where the piece is invisible.
        progress.set(
            withDelay(piece.delay, withTiming(1, { duration: piece.duration, easing: Easing.in(Easing.quad) })),
        );
    }, [progress, piece]);

    const fallStyle = useAnimatedStyle(() => {
        const fallen = progress.get();

        return {
            opacity: Math.min((1 - fallen) * 4, 1),
            transform: [
                { translateY: -20 + fallen * (height + 20) },
                { translateX: fallen * piece.drift },
                { rotate: `${fallen * piece.turn}deg` },
            ],
        };
    });

    // Inline `style`: every piece has its own place, size and color, and NativeWind only knows fixed classes.
    const pieceStyle = {
        position: "absolute",
        left: piece.left * width,
        width: piece.size,
        height: piece.size * 1.6,
        borderRadius: 2,
        backgroundColor: theme[piece.colorKey],
    } as const;

    return <Animated.View style={[pieceStyle, fallStyle]} />;
}
