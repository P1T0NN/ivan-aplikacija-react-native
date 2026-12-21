// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

// MUTATIONS
import { signOut } from "@/features/auth/mutations/signOut";

// Signs the user out. A failure (e.g. no connection) shows as a toast, and the user stays signed in.
export function LogoutButton() {
    const { t } = useTranslation();

    const signOutMutation = useAppMutation(signOut, {
        // The root layout swaps to the login screen once the session is gone: that is the feedback.
        successMessage: null,
    });

    const handleSignOut = () => {
        signOutMutation.mutate();
    };

    return (
        <Button variant="outline" disabled={signOutMutation.isPending} onPress={handleSignOut}>
            {signOutMutation.isPending && <Spinner />}
            <Text>{t("AuthFeature.LogoutButton.label")}</Text>
        </Button>
    );
}
