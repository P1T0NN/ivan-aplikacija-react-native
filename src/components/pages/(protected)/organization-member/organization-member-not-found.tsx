// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// Rust answered 404: this person isn't in the organization anymore (removed or left after the list was loaded).
// Says so plainly, with a way back to the list, instead of the general "doesn't exist" error with a retry that
// would only fail again.
export function OrganizationMemberNotFound() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const handleBackToMembers = () => {
        router.back();
    };

    return (
        <View className="items-center gap-6 px-8 pt-24">
            <View className="size-20 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "person.crop.circle.badge.xmark", android: "person_off" }}
                    size={34}
                    tintColor={theme.mutedForeground}
                />
            </View>

            <View className="max-w-xs items-center gap-1.5">
                <Text className="text-center text-lg font-semibold">
                    {t("OrganizationMemberPage.OrganizationMemberNotFound.title")}
                </Text>
                <Text variant="muted" className="text-center">
                    {t("OrganizationMemberPage.OrganizationMemberNotFound.description")}
                </Text>
            </View>

            <Button variant="outline" onPress={handleBackToMembers}>
                <Text>{t("OrganizationMemberPage.OrganizationMemberNotFound.backToMembers")}</Text>
            </Button>
        </View>
    );
}
