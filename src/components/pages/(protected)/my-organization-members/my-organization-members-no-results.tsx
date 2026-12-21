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

type MyOrganizationMembersNoResultsProps = {
    search: string;
};

// Shown when no member matches the search. Says how Rust matches (name or email starting with it), so "n" not
// finding "Ognjen" isn't a surprise.
export function MyOrganizationMembersNoResults({ search }: MyOrganizationMembersNoResultsProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="items-center gap-4 px-8 pt-12">
            <View className="size-16 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "magnifyingglass", android: "search" }}
                    size={26}
                    tintColor={theme.mutedForeground}
                />
            </View>

            <View className="max-w-xs items-center gap-1.5">
                <Text className="text-center text-lg font-semibold">
                    {t("MyOrganizationMembersPage.MyOrganizationMembersNoResults.title")}
                </Text>

                <Text variant="muted" className="text-center">
                    {t("MyOrganizationMembersPage.MyOrganizationMembersNoResults.description", {
                        search,
                    })}
                </Text>
            </View>
        </View>
    );
}
