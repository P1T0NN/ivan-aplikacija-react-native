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

// The My requests tab with no requests yet: what it's for, and a way to the join screen.
export function UserInvitationsAndRequestsJoinListEmpty() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const handleJoinOrganization = () => {
        router.push("/my-organizations/join-organization");
    };

    return (
        <View className="items-center gap-6 px-8 pt-16">
            <View className="size-20 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "paperplane", android: "send" }}
                    size={32}
                    tintColor={theme.mutedForeground}
                />
            </View>

            <View className="max-w-xs items-center gap-1.5">
                <Text className="text-center text-lg font-semibold">
                    {t(
                        "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinListEmpty.title",
                    )}
                </Text>

                <Text variant="muted" className="text-center">
                    {t(
                        "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinListEmpty.description",
                    )}
                </Text>
            </View>

            <Button variant="outline" onPress={handleJoinOrganization}>
                <SymbolView
                    name={{ ios: "key", android: "key" }}
                    size={16}
                    tintColor={theme.foreground}
                />

                <Text>
                    {t(
                        "MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinListEmpty.joinWithCode",
                    )}
                </Text>
            </Button>
        </View>
    );
}
