// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// Placeholder for the Explore tab until the real screen is built.
export default function ExplorePage() {
    const { t } = useTranslation();

    return (
        <View className="flex-1 items-center justify-center gap-2 bg-background px-6">
            <Text variant="h1">{t("ExplorePage.title")}</Text>
            <Text variant="muted" className="text-center">
                {t("ExplorePage.description")}
            </Text>
        </View>
    );
}
