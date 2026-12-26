// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { RecordSaleButton } from "@/features/sales/components/record-sale-button/record-sale-button";

// Placeholder for the Home tab until the real screen is built, with "Record a sale". Sign out is on the Profile tab.
export default function HomePage() {
    const { t } = useTranslation();

    return (
        <View className="flex-1 items-center justify-center gap-6 bg-background px-6">
            <View className="items-center gap-2">
                <Text variant="h1">{t("HomePage.title")}</Text>
                <Text variant="muted" className="text-center">
                    {t("HomePage.description")}
                </Text>
            </View>

            <RecordSaleButton />
        </View>
    );
}
