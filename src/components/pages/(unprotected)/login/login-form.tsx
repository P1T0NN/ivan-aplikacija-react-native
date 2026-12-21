// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// CONFIG
import { COMPANY_DATA } from "@/config";

// COMPONENTS
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";
import { AuthDivider } from "@/features/auth/components/auth-divider/auth-divider";
import { AuthTitle } from "@/features/auth/components/auth-title/auth-title";
import { GoogleSignInButton } from "@/features/auth/components/google-sign-in-button/google-sign-in-button";
import { SignInCodeForm } from "@/features/auth/components/sign-in-code-form/sign-in-code-form";
import { LoginFormButton } from "@/components/pages/(unprotected)/login/login-form-button";

// MUTATIONS
import { sendLoginSignInCode } from "@/features/auth/mutations/sendSignInCode";

// The sign-in form, in two steps: Google, or an email to send a sign-in code to; then, once it's sent, the code
// (SignInCodeForm) in place of the email step.
export function LoginForm() {
    const { t } = useTranslation();

    const [email, setEmail] = useState("");

    const sendSignInCodeMutation = useAppMutation(sendLoginSignInCode, {
        // The code step appearing is the feedback.
        successMessage: null,
    });

    // The validated input the code was sent with (email trimmed and lowercased).
    const sentSignInCodeValidatedInput = sendSignInCodeMutation.variables;

    const handleSendSignInCode = () => {
        sendSignInCodeMutation.mutate({ email });
    };

    // Back to the email step: forgetting the sent code's input does it.
    const handleChangeEmail = () => {
        sendSignInCodeMutation.reset();
    };

    // Stays on the code step while a new code is being sent.
    const isCodeStep = sentSignInCodeValidatedInput !== undefined && !sendSignInCodeMutation.isError;

    return (
        <View className="gap-6">
            <AuthTitle
                title={t("LoginPage.LoginForm.title")}
                subtitle={t("LoginPage.LoginForm.subtitle", { companyName: COMPANY_DATA.NAME })}
            />

            {isCodeStep ? (
                <SignInCodeForm
                    email={sentSignInCodeValidatedInput.email}
                    submitLabel={t("LoginPage.LoginForm.signIn")}
                    onResendCode={handleSendSignInCode}
                    isResendCodePending={sendSignInCodeMutation.isPending}
                    onChangeEmail={handleChangeEmail}
                />
            ) : (
                <>
                    <GoogleSignInButton mode="signIn" />

                    <AuthDivider />

                    <View className="gap-3">
                        <FormInput
                            label={t("LoginPage.LoginForm.emailLabel")}
                            error={sendSignInCodeMutation.fieldErrors.email}
                            className="h-11"
                            value={email}
                            onChangeText={setEmail}
                            placeholder={t("LoginPage.LoginForm.emailPlaceholder")}
                            autoCapitalize="none"
                            autoComplete="email"
                            autoCorrect={false}
                            keyboardType="email-address"
                            textContentType="emailAddress"
                            returnKeyType="send"
                            editable={!sendSignInCodeMutation.isPending}
                            onSubmitEditing={handleSendSignInCode}
                        />

                        <LoginFormButton
                            isPending={sendSignInCodeMutation.isPending}
                            onPress={handleSendSignInCode}
                        />

                        {/* The code couldn't be sent. */}
                        {sendSignInCodeMutation.isError && (
                            <ErrorMessage
                                message={t("ErrorMessages.Auth.SIGN_IN_CODE_NOT_SENT")}
                                className="text-center"
                            />
                        )}
                    </View>
                </>
            )}
        </View>
    );
}
