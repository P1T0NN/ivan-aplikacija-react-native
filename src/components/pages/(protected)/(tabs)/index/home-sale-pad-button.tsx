// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// LIBRARIES
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { useHomeExample } from "@/components/pages/(protected)/(tabs)/index/home-example-provider";

// DATA
import { EXAMPLE_ORGANIZATION } from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

// UTILS
import { formatMoney } from "@/utils/formatMoney";

// One amount to record in the example. It gives way under the finger and springs back.
export function HomeSalePadButton({ amount }: { amount: number }) {
    const { t, i18n } = useTranslation();

    const { recordSale } = useHomeExample();

    const scale = useSharedValue(1);

    const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

    const amountLabel = formatMoney(amount, EXAMPLE_ORGANIZATION.currency, i18n.language);

    const handlePressIn = () => {
        scale.set(withSpring(0.92, { duration: 150 }));
    };

    const handlePressOut = () => {
        scale.set(withSpring(1, { duration: 500, dampingRatio: 0.4 }));
    };

    const handleRecordSale = () => {
        recordSale(amount);
    };

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("HomePage.HomeSalePad.recordSale", { amount: amountLabel })}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={handleRecordSale}
            className="flex-1"
        >
            <Animated.View style={pressStyle}>
                <View className="h-16 items-center justify-center rounded-2xl bg-primary px-2">
                    <Text
                        className="text-lg font-extrabold tabular-nums text-primary-foreground"
                        numberOfLines={1}
                        adjustsFontSizeToFit
                    >
                        {amountLabel}
                    </Text>
                </View>
            </Animated.View>
        </Pressable>
    );
}
