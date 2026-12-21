// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// The top of Delete account: a red warning, the heading, and what is deleted for good.
export function ProfileDeleteAccountHeader() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="items-center gap-3">
            <View className="size-16 items-center justify-center rounded-full bg-destructive/10">
                <SymbolView
                    name={{ ios: "exclamationmark.triangle.fill", android: "warning" }}
                    size={28}
                    tintColor={theme.destructive}
                />
            </View>

            <View className="items-center gap-1.5">
                <Text variant="h3" className="text-center">
                    {t("ProfileDeleteAccountPage.ProfileDeleteAccountHeader.heading")}
                </Text>
                <Text variant="muted" className="max-w-xs text-center">
                    {t("ProfileDeleteAccountPage.ProfileDeleteAccountHeader.description")}
                </Text>
            </View>
        </View>
    );
}
