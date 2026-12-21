// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// The small "You" tag next to the signed-in user's own name (their member card, their member page), so they find
// themselves at a glance.
export function OrganizationYouIndicator() {
    const { t } = useTranslation();

    return (
        <View className="rounded-full bg-muted px-2 py-0.5">
            <Text className="text-xs font-medium text-muted-foreground">
                {t("OrganizationsFeature.OrganizationYouIndicator.you")}
            </Text>
        </View>
    );
}
