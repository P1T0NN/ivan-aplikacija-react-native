// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n/config";
import { getAppLanguage } from "@/lib/i18n/language";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { BottomSheetTrigger } from "@/components/ui/custom-components/bottom-sheet-trigger/bottom-sheet-trigger";
import { LanguageSelector } from "@/components/ui/custom-components/language-selector/language-selector";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// The app's language: a button showing the current one (in its own name) that opens LanguageSelector in a sheet.
// Picking one saves it and reloads the app into it.
export function ProfileLanguage() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const currentLanguageName = SUPPORTED_LANGUAGES[getAppLanguage()];

    return (
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("ProfilePage.ProfileLanguage.title")}
            </Text>

            <BottomSheetTrigger
                trigger={
                    <>
                        <SymbolView
                            name={{ ios: "globe", android: "language" }}
                            size={16}
                            tintColor={theme.foreground}
                        />
                        <Text>{currentLanguageName}</Text>
                    </>
                }
                triggerAccessibilityLabel={t("ProfilePage.ProfileLanguage.changeLanguage", {
                    language: currentLanguageName,
                })}
            >
                <LanguageSelector />
            </BottomSheetTrigger>
        </View>
    );
}
