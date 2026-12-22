// LIBRARIES
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// MUTATIONS
import { connectGoogle } from "@/features/auth/mutations/connectGoogle";

// "Connect" on the Google row of Sign-in methods, while no Google account is connected.
export function ConnectGoogleButton() {
    const { t } = useTranslation();

    const connectGoogleMutation = useAppMutation(connectGoogle, {
        // Toasted below instead: when the user closed the browser there's nothing to say.
        successMessage: null,
        onSuccess: (isConnected) => {
            if (isConnected) toast.success(t("AuthFeature.ConnectGoogleButton.connected"));
        },
    });

    const handleConnectGoogle = () => {
        connectGoogleMutation.mutate();
    };

    return (
        <>
            <Button
                variant="outline"
                size="sm"
                disabled={connectGoogleMutation.isPending}
                onPress={handleConnectGoogle}
            >
                {connectGoogleMutation.isPending && <Spinner />}
                <Text>{t("AuthFeature.ConnectGoogleButton.connect")}</Text>
            </Button>

            {/* w-full wraps it onto its own line under the whole row (ProfileSignInMethodItem's flex-wrap);
            pl-10 lines it up with the label. */}
            <ErrorMessage message={connectGoogleMutation.errorMessage} className="w-full pl-10" />
        </>
    );
}
