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

// The owner role, instead of the form: it has every permission (Rust sends it no list), and Rust refuses to edit or
// delete it. Only an ownership transfer, from a member's page, gives it to someone else.
export function OrganizationRoleOwnerNotice() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("OrganizationRolePage.OrganizationRoleOwnerNotice.title")}
            </Text>

            <View className="flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4">
                <SymbolView
                    name={{ ios: "checkmark.seal.fill", android: "verified" }}
                    size={18}
                    tintColor={theme.foreground}
                />
                <View className="flex-1 gap-0.5">
                    <Text className="font-medium">
                        {t("OrganizationRolePage.OrganizationRoleOwnerNotice.everything")}
                    </Text>
                    <Text variant="muted">
                        {t("OrganizationRolePage.OrganizationRoleOwnerNotice.description")}
                    </Text>
                </View>
            </View>
        </View>
    );
}
