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

// The top of the invite form: an envelope, the heading and who can be invited.
export function OrganizationMembersInviteMemberHeader() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="items-center gap-3">
            <View className="size-16 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "envelope", android: "mail" }}
                    size={28}
                    tintColor={theme.foreground}
                />
            </View>

            <View className="items-center gap-1.5">
                <Text variant="h3" className="text-center">
                    {t("OrganizationMembersInviteMemberPage.OrganizationMembersInviteMemberHeader.heading")}
                </Text>
                <Text variant="muted" className="max-w-xs text-center">
                    {t("OrganizationMembersInviteMemberPage.OrganizationMembersInviteMemberHeader.description")}
                </Text>
            </View>
        </View>
    );
}
