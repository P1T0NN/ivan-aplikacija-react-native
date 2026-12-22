// LIBRARIES
import { useTranslation } from "react-i18next";
import { SESSION_REVOKE_DELAY_IN_MINUTES } from "@/lib/betterAuth/config";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { revokeMyOtherSessions } from "@/features/auth/mutations/revokeMyOtherSessions";

// Red "Sign out of all other devices", confirmed first. Callers show it only when there are other devices.
export function RevokeMyOtherSessionsButton() {
    const { t } = useTranslation();

    const revokeMyOtherSessionsMutation = useAppMutation(revokeMyOtherSessions, {
        successMessage: t("AuthFeature.RevokeMyOtherSessionsButton.signedOut"),
    });

    // Closes only once it went through; a failure stays visible in the dialog.
    const handleRevokeOtherSessions = (close: () => void) => {
        revokeMyOtherSessionsMutation.mutate(undefined, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            destructive
            label={t("AuthFeature.RevokeMyOtherSessionsButton.signOutOthers")}
            title={t("AuthFeature.RevokeMyOtherSessionsButton.confirmTitle")}
            description={t("AuthFeature.RevokeMyOtherSessionsButton.confirmDescription", {
                minutes: SESSION_REVOKE_DELAY_IN_MINUTES,
            })}
            isPending={revokeMyOtherSessionsMutation.isPending}
            errorMessage={revokeMyOtherSessionsMutation.errorMessage}
            onOpen={revokeMyOtherSessionsMutation.reset}
            onConfirm={handleRevokeOtherSessions}
        />
    );
}
