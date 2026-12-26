// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type MyOrganizationsEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
};

// Shown when the list has no organizations: its error with a retry if the request failed, otherwise that the user
// belongs to none yet, with the two ways to get one: create it, or join with a code.
// The header's "+" stays hidden meanwhile, so these are the only way in.
export function MyOrganizationsEmpty({ query }: MyOrganizationsEmptyProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const handleCreateOrganization = () => {
        router.push("/my-organizations/create-organization");
    };

    const handleJoinOrganization = () => {
        router.push("/my-organizations/join-organization");
    };

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    return (
        <EmptyState
            icon={{ ios: "building.2", android: "corporate_fare" }}
            title={t("MyOrganizationsPage.MyOrganizationsEmpty.title")}
            description={t("MyOrganizationsPage.MyOrganizationsEmpty.description")}
        >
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
        </EmptyState>
    );
}
