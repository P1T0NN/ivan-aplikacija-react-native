// LIBRARIES
import { useTranslation } from "react-i18next";
import { SESSION_REVOKE_DELAY_IN_MINUTES } from "@/lib/betterAuth/config";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { revokeMySession } from "@/features/auth/mutations/revokeMySession";

type RevokeMySessionButtonProps = {
    sessionId: string;
    // The device as the row shows it, e.g. "Chrome on Windows", for the dialog's text.
    deviceLabel: string;
};

// Red "Sign out" on one of the user's other devices, confirmed first.
export function RevokeMySessionButton({ sessionId, deviceLabel }: RevokeMySessionButtonProps) {
    const { t } = useTranslation();

    const revokeMySessionMutation = useAppMutation(revokeMySession, {
        successMessage: t("AuthFeature.RevokeMySessionButton.signedOut"),
    });

    // Closes only once it went through; a failure stays visible in the dialog.
    const handleRevokeSession = (close: () => void) => {
        revokeMySessionMutation.mutate(sessionId, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            destructive
            label={t("AuthFeature.RevokeMySessionButton.signOut")}
            title={t("AuthFeature.RevokeMySessionButton.confirmTitle", { device: deviceLabel })}
            description={t("AuthFeature.RevokeMySessionButton.confirmDescription", {
                device: deviceLabel,
                minutes: SESSION_REVOKE_DELAY_IN_MINUTES,
            })}
            triggerSize="sm"
            isPending={revokeMySessionMutation.isPending}
            errorMessage={revokeMySessionMutation.errorMessage}
            onOpen={revokeMySessionMutation.reset}
            onConfirm={handleRevokeSession}
        />
    );
}
