// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { disconnectGoogle } from "@/features/auth/mutations/disconnectGoogle";

type DisconnectGoogleButtonProps = {
    // The account row's `id` from fetchMyAccountsQuery.
    accountId: string;
};

// Red "Disconnect" on the Google row of Sign-in methods, confirmed first. Afterwards the row shows Connect.
export function DisconnectGoogleButton({ accountId }: DisconnectGoogleButtonProps) {
    const { t } = useTranslation();

    const disconnectGoogleMutation = useAppMutation(disconnectGoogle, {
        successMessage: t("AuthFeature.DisconnectGoogleButton.disconnected"),
    });

    // Closes only once it went through; a failure stays visible in the dialog.
    const handleDisconnectGoogle = (close: () => void) => {
        disconnectGoogleMutation.mutate(accountId, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            destructive
            label={t("AuthFeature.DisconnectGoogleButton.disconnect")}
            title={t("AuthFeature.DisconnectGoogleButton.confirmTitle")}
            description={t("AuthFeature.DisconnectGoogleButton.confirmDescription")}
            triggerSize="sm"
            isPending={disconnectGoogleMutation.isPending}
            errorMessage={disconnectGoogleMutation.errorMessage}
            onOpen={disconnectGoogleMutation.reset}
            onConfirm={handleDisconnectGoogle}
        />
    );
}
