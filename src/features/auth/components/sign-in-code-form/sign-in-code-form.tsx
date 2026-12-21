// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { SIGN_IN_CODE_EXPIRES_IN_MINUTES, SIGN_IN_CODE_LENGTH } from "@/lib/betterAuth/config";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// MUTATIONS
import { signInWithCode } from "@/features/auth/mutations/signInWithCode";

type SignInCodeFormProps = {
    // Where the code went (validated: trimmed, lowercased).
    email: string;
    // From the sign-up form: the new account's name. Left out on sign-in.
    name?: string;
    // The main button: "Sign in" on login, "Create account" on sign-up.
    submitLabel: string;
    // Sends a new code (the form's send mutation), which replaces the old one.
    onResendCode: () => void;
    isResendCodePending: boolean;
    // Back to the email step, to send the code somewhere else.
    onChangeEmail: () => void;
};

// The second step of signing in or up, in place of the email form once the code is sent: where it went and how long it
// works, the code field (the phone offers the code from the email above the keyboard), the main button, and "Send a new
// code" / "Use a different email". No navigation on success: the root layout swaps to the app once signed in.
export function SignInCodeForm({
    email,
    name,
    submitLabel,
    onResendCode,
    isResendCodePending,
    onChangeEmail,
}: SignInCodeFormProps) {
    const { t } = useTranslation();

    const [code, setCode] = useState("");

    const signInWithCodeMutation = useAppMutation(signInWithCode, {
        // The app appearing is the feedback.
        successMessage: null,
    });

    const isBusy = signInWithCodeMutation.isPending || isResendCodePending;

    const handleSignIn = () => {
        signInWithCodeMutation.mutate({ email, code, name });
    };

    const handleResendCode = () => {
        // The old code stops working, so the field and its error start fresh.
        setCode("");
        signInWithCodeMutation.reset();
        onResendCode();
    };

    return (
        <View className="gap-4">
            <Text
                // Screen readers announce it when it appears.
                accessibilityLiveRegion="polite"
                className="text-center text-sm text-muted-foreground"
            >
                {t("AuthFeature.SignInCodeForm.codeSent", {
                    email,
                    length: SIGN_IN_CODE_LENGTH,
                    minutes: SIGN_IN_CODE_EXPIRES_IN_MINUTES,
                })}
            </Text>

            <FormInput
                label={t("AuthFeature.SignInCodeForm.codeLabel")}
                error={signInWithCodeMutation.fieldErrors.code}
                className="h-11"
                value={code}
                onChangeText={setCode}
                placeholder={t("AuthFeature.SignInCodeForm.codePlaceholder")}
                keyboardType="number-pad"
                // iOS and Android offer the code from the email or a notification above the keyboard.
                textContentType="oneTimeCode"
                autoComplete="one-time-code"
                maxLength={SIGN_IN_CODE_LENGTH}
                autoFocus
                returnKeyType="done"
                editable={!isBusy}
                onSubmitEditing={handleSignIn}
            />

            <Button size="lg" disabled={isBusy} onPress={handleSignIn}>
                {signInWithCodeMutation.isPending && <Spinner />}
                <Text>{submitLabel}</Text>
            </Button>

            {/* Wrong or expired code, or too many tries, under the button. */}
            <ErrorMessage message={signInWithCodeMutation.errorMessage} className="text-center" />

            <View className="flex-row justify-center gap-2">
                <Button variant="ghost" size="sm" disabled={isBusy} onPress={handleResendCode}>
                    {isResendCodePending && <Spinner />}
                    <Text>{t("AuthFeature.SignInCodeForm.sendNewCode")}</Text>
                </Button>

                <Button variant="ghost" size="sm" disabled={isBusy} onPress={onChangeEmail}>
                    <Text>{t("AuthFeature.SignInCodeForm.useDifferentEmail")}</Text>
                </Button>
            </View>
        </View>
    );
}
