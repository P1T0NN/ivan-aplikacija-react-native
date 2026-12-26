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

type UserInvitationsAndRequestsJoinListEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
};

// The My requests tab with nothing in it: the error with a retry if the request failed, otherwise what it's for, and a
// way to the join screen.
export function UserInvitationsAndRequestsJoinListEmpty({ query }: UserInvitationsAndRequestsJoinListEmptyProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const handleJoinOrganization = () => {
        router.push("/my-organizations/join-organization");
    };

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    return (
        <EmptyState
            icon={{ ios: "paperplane", android: "send" }}
            title={t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinListEmpty.title")}
            description={t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsJoinListEmpty.description")}
        >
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
        </EmptyState>
    );
}
