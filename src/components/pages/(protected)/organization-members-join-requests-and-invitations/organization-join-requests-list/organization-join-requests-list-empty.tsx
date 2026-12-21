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

// The Join requests tab with nothing waiting: an icon and a line saying where requests come from.
export function OrganizationJoinRequestsListEmpty() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="items-center gap-4 px-8 pt-16">
            <View className="size-20 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "person.badge.plus", android: "person_add" }}
                    size={34}
                    tintColor={theme.mutedForeground}
                />
            </View>

            <View className="max-w-xs items-center gap-1.5">
                <Text className="text-center text-lg font-semibold">
                    {t(
                        "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestsListEmpty.title",
                    )}
                </Text>
                <Text variant="muted" className="text-center">
                    {t(
                        "OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestsListEmpty.description",
                    )}
                </Text>
            </View>
        </View>
    );
}
