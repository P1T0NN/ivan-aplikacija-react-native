// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// MUTATIONS
import { signOut } from "@/features/auth/mutations/signOut";

// Signs the user out; the root layout then swaps to the login screen. A failure (e.g. no connection) shows under the
// button, and the user stays signed in. An outline button in red (border, icon and text), but not
// filled red like a destructive action: nothing is lost, the user can sign back in.
export function LogoutButton() {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const signOutMutation = useAppMutation(signOut, {
        successMessage: t("AuthFeature.LogoutButton.signedOut"),
    });

    const handleSignOut = () => {
        signOutMutation.mutate();
    };

    return (
        <>
            {/* dark: too, because the outline variant sets its own dark colors. */}
            <Button
                variant="outline"
                className="border-destructive/50 active:bg-destructive/10 dark:border-destructive/50 dark:active:bg-destructive/10"
                disabled={signOutMutation.isPending}
                onPress={handleSignOut}
            >
                {signOutMutation.isPending ? (
                    <Spinner className="text-destructive" />
                ) : (
                    <SymbolView
                        name={{ ios: "rectangle.portrait.and.arrow.right", android: "logout" }}
                        size={16}
                        tintColor={theme.destructive}
                    />
                )}
                <Text className="text-destructive">{t("AuthFeature.LogoutButton.label")}</Text>
            </Button>

            <ErrorMessage message={signOutMutation.errorMessage} />
        </>
    );
}
