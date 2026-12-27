// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { HomeSalePadButton } from "@/components/pages/(protected)/(tabs)/index/home-sale-pad-button";
import { HomeSalePadFlyingAmount } from "@/components/pages/(protected)/(tabs)/index/home-sale-pad-flying-amount";
import { useHomeExample } from "@/components/pages/(protected)/(tabs)/index/home-example-provider";

// DATA
import { EXAMPLE_ORGANIZATION, EXAMPLE_SALE_AMOUNTS } from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

// UTILS
import { formatMoney } from "@/utils/formatMoney";

// Three amounts under the example's total on the app's Home. Tapping one records a sale in the example.
export function HomeSalePad() {
    const { t, i18n } = useTranslation();

    const { lastSale } = useHomeExample();

    const lastAmountLabel = lastSale
        ? `+${formatMoney(lastSale.amount, EXAMPLE_ORGANIZATION.currency, i18n.language)}`
        : "";

    return (
        <View className="gap-2.5">
            <View className="flex-row gap-2.5">
                {EXAMPLE_SALE_AMOUNTS.map((amount) => (
                    <HomeSalePadButton key={amount} amount={amount} />
                ))}
            </View>

            <Text variant="muted" className="text-center">
                {t("HomePage.HomeSalePad.hint")}
            </Text>

            {lastSale && (
                <View pointerEvents="none" className="absolute inset-x-0 top-0 items-center">
                    {/* The key makes a new one for every sale. */}
                    <HomeSalePadFlyingAmount key={lastSale.id} amountLabel={lastAmountLabel} />
                </View>
            )}
        </View>
    );
}
