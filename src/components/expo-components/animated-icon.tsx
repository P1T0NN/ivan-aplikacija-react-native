import { Image } from "expo-image";
import * as SplashScreen from "expo-splash-screen";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { Easing, Keyframe } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { THEME } from "@/lib/theme";
import { useColorScheme } from "@/hooks/useColorScheme";

const DURATION = 600;

// Looks exactly like the native splash screen (expo-splash-screen in app.json: the same image, size and colors), takes over
// from it when the app is ready, and fades out.
export function AnimatedSplashOverlay() {
    const theme = THEME[useColorScheme()];
    const [animate, setAnimate] = useState(false);
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    const splashKeyframe = new Keyframe({
        0: {
            transform: [{ scale: 1 }],
            opacity: 1,
        },
        20: {
            opacity: 1,
        },
        70: {
            opacity: 0,
            easing: Easing.elastic(0.7),
        },
        100: {
            opacity: 0,
            transform: [{ scale: 1 }],
            easing: Easing.elastic(0.7),
        },
    });

    const overlayStyle = [styles.splashOverlay, { backgroundColor: theme.background }];
    const image = <Image style={styles.splashImage} source={require("@/assets/images/splash-icon.png")} />;

    return animate ? (
        <Animated.View
            entering={splashKeyframe.duration(DURATION).withCallback((finished) => {
                "worklet";
                if (finished) {
                    scheduleOnRN(setVisible, false);
                }
            })}
            style={overlayStyle}
        >
            {image}
        </Animated.View>
    ) : (
        <View
            onLayout={() => {
                SplashScreen.hideAsync().finally(() => {
                    setAnimate(true);
                });
            }}
            style={overlayStyle}
        >
            {image}
        </View>
    );
}

const styles = StyleSheet.create({
    // app.json's imageWidth.
    splashImage: {
        width: 120,
        height: 120,
    },
    splashOverlay: {
        ...StyleSheet.absoluteFill,
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
    },
});
