// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { LogoutButton } from "@/features/auth/components/logout-button/logout-button";

// Placeholder for the Home tab until the real screen is built. Holds the sign-out button until there's a Settings tab.
export default function HomePage() {
    const { t } = useTranslation();

    return (
        <View className="flex-1 items-center justify-center gap-2 bg-background px-6">
            <Text variant="h1">{t("HomePage.title")}</Text>
            <Text variant="muted" className="text-center">
                {t("HomePage.description")}
            </Text>

            <View className="mt-6">
                <LogoutButton />
            </View>
        </View>
    );
}
