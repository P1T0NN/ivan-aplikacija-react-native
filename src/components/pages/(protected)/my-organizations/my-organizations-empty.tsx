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

// Shown when the user belongs to no organization yet, with the two ways to get one: create it, or join with a code.
// The header's "+" stays hidden meanwhile, so these are the only way in.
export function MyOrganizationsEmpty() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const handleCreateOrganization = () => {
        router.push("/my-organizations/create-organization");
    };

    const handleJoinOrganization = () => {
        router.push("/my-organizations/join-organization");
    };

    return (
        <View className="items-center gap-6 px-8 pt-16">
            <View className="size-20 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "building.2", android: "corporate_fare" }}
                    size={36}
                    tintColor={theme.mutedForeground}
                />
            </View>

            <View className="max-w-xs items-center gap-1.5">
                <Text className="text-center text-lg font-semibold">
                    {t("MyOrganizationsPage.MyOrganizationsEmpty.title")}
                </Text>
                <Text variant="muted" className="text-center">
                    {t("MyOrganizationsPage.MyOrganizationsEmpty.description")}
                </Text>
            </View>

            <View className="w-full max-w-xs gap-3">
                <Button size="lg" onPress={handleCreateOrganization}>
                    <SymbolView
                        name={{ ios: "plus", android: "add" }}
                        size={16}
                        tintColor={theme.primaryForeground}
                    />
                    <Text>{t("MyOrganizationsPage.MyOrganizationsEmpty.createOrganization")}</Text>
                </Button>

                <Button size="lg" variant="outline" onPress={handleJoinOrganization}>
                    <SymbolView
                        name={{ ios: "key", android: "key" }}
                        size={16}
                        tintColor={theme.foreground}
                    />
                    <Text>{t("MyOrganizationsPage.MyOrganizationsEmpty.joinWithCode")}</Text>
                </Button>
            </View>
        </View>
    );
}
