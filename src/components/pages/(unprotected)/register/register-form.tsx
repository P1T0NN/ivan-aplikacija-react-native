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
import { RegisterFormButton } from "@/components/pages/(unprotected)/register/register-form-button";

// MUTATIONS
import { sendRegisterSignInCode } from "@/features/auth/mutations/sendSignInCode";

// SYSTEM DESIGN: there are no passwords, so signing up is the same emailed code as signing in, plus a name.
// Better Auth creates the account when the code is entered. Cost: an unknown email on the login screen also gets an
// account (without a name). Accepted so nobody gets stuck on "no account found"; to forbid it, set
// `disableSignUp: true` in the server's emailOTP() and use a separate sign-up call.

// The sign-up form, in two steps: Google, or a name and an email to send a code to; then, once it's sent, the code
// (SignInCodeForm) in place of the first step. The account is created with the name when the code is entered.
export function RegisterForm() {
    const { t } = useTranslation();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const sendSignInCodeMutation = useAppMutation(sendRegisterSignInCode, {
        // The code step appearing is the feedback.
        successMessage: null,
    });

    // The validated input the code was sent with (name trimmed, email trimmed and lowercased).
    const sentSignInCodeValidatedInput = sendSignInCodeMutation.variables;

    const handleCreateAccount = () => {
        sendSignInCodeMutation.mutate({ name, email });
    };

    // Back to the first step: forgetting the sent code's input does it. The name and email stay filled in.
    const handleChangeEmail = () => {
        sendSignInCodeMutation.reset();
    };

    // Stays on the code step while a new code is being sent.
    const isCodeStep = sentSignInCodeValidatedInput !== undefined && !sendSignInCodeMutation.isError;

    return (
        <View className="gap-6">
            <AuthTitle
                title={t("RegisterPage.RegisterForm.title")}
                subtitle={t("RegisterPage.RegisterForm.subtitle", {
                    companyName: COMPANY_DATA.NAME,
                })}
            />

            {isCodeStep ? (
                <SignInCodeForm
                    email={sentSignInCodeValidatedInput.email}
                    name={sentSignInCodeValidatedInput.name}
                    submitLabel={t("RegisterPage.RegisterForm.createAccount")}
                    onResendCode={handleCreateAccount}
                    isResendCodePending={sendSignInCodeMutation.isPending}
                    onChangeEmail={handleChangeEmail}
                />
            ) : (
                <>
                    <GoogleSignInButton mode="signUp" />

                    <AuthDivider />

                    <View className="gap-3">
                        <FormInput
                            label={t("RegisterPage.RegisterForm.nameLabel")}
                            error={sendSignInCodeMutation.fieldErrors.name}
                            className="h-11"
                            value={name}
                            onChangeText={setName}
                            placeholder={t("RegisterPage.RegisterForm.namePlaceholder")}
                            autoCapitalize="words"
                            autoComplete="name"
                            textContentType="name"
                            returnKeyType="next"
                            editable={!sendSignInCodeMutation.isPending}
                        />

                        <FormInput
                            label={t("RegisterPage.RegisterForm.emailLabel")}
                            error={sendSignInCodeMutation.fieldErrors.email}
                            className="h-11"
                            value={email}
                            onChangeText={setEmail}
                            placeholder={t("RegisterPage.RegisterForm.emailPlaceholder")}
                            autoCapitalize="none"
                            autoComplete="email"
                            autoCorrect={false}
                            keyboardType="email-address"
                            textContentType="emailAddress"
                            returnKeyType="send"
                            editable={!sendSignInCodeMutation.isPending}
                            onSubmitEditing={handleCreateAccount}
                        />

                        <RegisterFormButton
                            isPending={sendSignInCodeMutation.isPending}
                            onPress={handleCreateAccount}
                        />

                        {/* The code couldn't be sent: about the whole form (name and email), so it goes under the button. */}
                        {sendSignInCodeMutation.isError && (
                            <ErrorMessage
                                message={t("ErrorMessages.Auth.ACCOUNT_NOT_CREATED")}
                                className="text-center"
                            />
                        )}
                    </View>
                </>
            )}
        </View>
    );
}
