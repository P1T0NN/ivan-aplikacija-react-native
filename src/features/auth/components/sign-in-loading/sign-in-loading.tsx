// REACT IMPORTS
import { useEffect } from "react";

// REACT NATIVE IMPORTS
import { StyleSheet, View } from "react-native";

// LIBRARIES
import { Portal } from "@rn-primitives/portal";
import { useTranslation } from "react-i18next";
import Animated, {
    FadeIn,
    FadeOut,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

// COMPONENTS
import { LogoSvg } from "@/components/ui/custom-components/logo/logo-svg";

type SignInLoadingProps = {
    // "browser" until the provider's browser closes, then "session" until the user is signed in. The logo draws itself again
    // for the second one: the first time was behind the browser.
    step: "browser" | "session";
};

const OVERLAY_ENTERING = FadeIn.duration(200);
const OVERLAY_EXITING = FadeOut.duration(350);

// Once the logo has drawn itself.
const PULSE_DELAY_MS = 1200;

// Covers the whole screen while signing in: the logo draws itself in the center, then pulses softly for as long as it takes.
// In a Portal, so it lies over the root layout's screens: it's still there when they swap from the login page to the app,
// and fades out over the app.
export function SignInLoading({ step }: SignInLoadingProps) {
    const { t } = useTranslation();

    const scale = useSharedValue(1);

    useEffect(() => {
        scale.set(withDelay(PULSE_DELAY_MS, withRepeat(withTiming(1.06, { duration: 800 }), -1, true)));
    }, [scale]);

    const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

    return (
        <Portal name="sign-in-loading">
            <Animated.View entering={OVERLAY_ENTERING} exiting={OVERLAY_EXITING} style={StyleSheet.absoluteFill}>
                <View accessibilityViewIsModal className="flex-1 items-center justify-center bg-background">
                    <Animated.View style={pulseStyle}>
                        <LogoSvg key={step} size={120} animation label={t("AuthFeature.SignInLoading.signingIn")} />
                    </Animated.View>
                </View>
            </Animated.View>
        </Portal>
    );
}
