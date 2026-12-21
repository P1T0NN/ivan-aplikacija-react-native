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

// The Invitations tab with no open invitations: an icon and a line saying what shows up here.
export function OrganizationInvitationsListEmpty() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="items-center gap-4 px-8 pt-16">
            <View className="size-20 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "envelope.open", android: "drafts" }}
                    size={34}
                    tintColor={theme.mutedForeground}
                />
            </View>

            <View className="max-w-xs items-center gap-1.5">
                <Text className="text-center text-lg font-semibold">
                    {t(
                        "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationsListEmpty.title",
                    )}
                </Text>
                <Text variant="muted" className="text-center">
                    {t(
                        "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationInvitationsListEmpty.description",
                    )}
                </Text>
            </View>
        </View>
    );
}
