// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// CONFIG
import { ACCOUNT_DELETION_CODE_EXPIRES_IN_MINUTES } from "@/features/profile/config";

// MUTATIONS
import { deleteUserAccount } from "@/features/profile/mutations/deleteUserAccount";
import { requestAccountDeletionCode } from "@/features/profile/mutations/requestAccountDeletionCode";

// The two steps, once nothing is in the way:
// 1. "Email me a code": Rust emails a 6-digit code.
// 2. The code field and the red "Delete my account". The code is the confirmation, so there's no extra dialog. On
//    success the user is signed out and the root layout shows login. "Send a new code" replaces the code.
export function ProfileDeleteAccountForm() {
    const { t } = useTranslation();

    const { data: session } = authClient.useSession();

    const [hasSentCode, setHasSentCode] = useState(false);
    const [code, setCode] = useState("");

    const requestCodeMutation = useAppMutation(requestAccountDeletionCode, {
        successMessage: t("ProfileDeleteAccountPage.ProfileDeleteAccountForm.codeSent"),
        onSuccess: () => setHasSentCode(true),
    });

    const deleteUserAccountMutation = useAppMutation(deleteUserAccount, {
        successMessage: t("ProfileDeleteAccountPage.ProfileDeleteAccountForm.accountDeleted"),
    });

    const isBusy = requestCodeMutation.isPending || deleteUserAccountMutation.isPending;
    // The last thing that failed: deleting (wrong code), or sending a new code.
    const deleteAccountErrorMessage =
        deleteUserAccountMutation.errorMessage ?? requestCodeMutation.errorMessage;

    const handleSendCode = () => {
        // A new code makes the old one stop working, so the field starts empty.
        setCode("");
        deleteUserAccountMutation.reset();
        requestCodeMutation.mutate();
    };

    const handleDeleteAccount = () => {
        deleteUserAccountMutation.mutate({ code });
    };

    if (!hasSentCode) {
        return (
            <View className="gap-4">
                <Button
                    size="lg"
                    disabled={requestCodeMutation.isPending}
                    onPress={handleSendCode}
                >
                    {requestCodeMutation.isPending && <Spinner />}
                    <Text>{t("ProfileDeleteAccountPage.ProfileDeleteAccountForm.sendCode")}</Text>
                </Button>

                <ErrorMessage message={requestCodeMutation.errorMessage} className="text-center" />
            </View>
        );
    }

    return (
        <View className="gap-4">
            <Text variant="muted" className="text-center">
                {t("ProfileDeleteAccountPage.ProfileDeleteAccountForm.codeSentHint", {
                    email: session?.user.email ?? "",
                    minutes: ACCOUNT_DELETION_CODE_EXPIRES_IN_MINUTES,
                })}
            </Text>

            <FormInput
                label={t("ProfileDeleteAccountPage.ProfileDeleteAccountForm.codeLabel")}
                error={deleteUserAccountMutation.fieldErrors.code}
                value={code}
                onChangeText={setCode}
                placeholder={t("ProfileDeleteAccountPage.ProfileDeleteAccountForm.codePlaceholder")}
                keyboardType="number-pad"
                // iOS and Android offer the code from the email or a notification above the keyboard.
                textContentType="oneTimeCode"
                autoComplete="one-time-code"
                maxLength={6}
                autoFocus
                editable={!isBusy}
            />

            <Button
                size="lg"
                variant="destructive"
                disabled={isBusy}
                onPress={handleDeleteAccount}
            >
                {deleteUserAccountMutation.isPending && <Spinner />}
                <Text>{t("ProfileDeleteAccountPage.ProfileDeleteAccountForm.deleteAccount")}</Text>
            </Button>

            {/* Why it failed (wrong or expired code, too many tries), under the button. */}
            <ErrorMessage
                message={deleteAccountErrorMessage}
                className="text-center"
            />

            <Button variant="ghost" disabled={isBusy} onPress={handleSendCode}>
                {requestCodeMutation.isPending && <Spinner />}
                <Text>{t("ProfileDeleteAccountPage.ProfileDeleteAccountForm.sendNewCode")}</Text>
            </Button>
        </View>
    );
}
