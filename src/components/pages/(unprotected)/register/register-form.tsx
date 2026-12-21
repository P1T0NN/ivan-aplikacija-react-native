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
import { MagicLinkSent } from "@/features/auth/components/magic-link-sent/magic-link-sent";
import { RegisterFormButton } from "@/components/pages/(unprotected)/register/register-form-button";

// MUTATIONS
import { sendRegisterMagicLink } from "@/features/auth/mutations/sendMagicLink";

// SYSTEM DESIGN: there are no passwords, so signing up is the same magic link as signing in, plus a name.
// Better Auth creates the account when the link is opened. Cost: an unknown email on the login screen
// also gets an account (without a name). Accepted so nobody gets stuck on "no account found";
// to forbid it, set `disableSignUp: true` in the server's magicLink() and use a separate sign-up call.

// The sign-up form: Google, or a name and an email for a magic link. Once the link is sent it shows
// MagicLinkSent in its place.
export function RegisterForm() {
    const { t } = useTranslation();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const sendMagicLinkMutation = useAppMutation(sendRegisterMagicLink, {
        // MagicLinkSent under the button is the feedback.
        successMessage: null,
    });

    // The validated input the link was sent with (name trimmed, email trimmed and lowercased).
    const sentMagicLinkValidatedInput = sendMagicLinkMutation.variables;

    const handleCreateAccount = () => {
        sendMagicLinkMutation.mutate({ name, email });
    };

    return (
        <View className="gap-6">
            <AuthTitle
                title={t("RegisterPage.RegisterForm.title")}
                subtitle={t("RegisterPage.RegisterForm.subtitle", {
                    companyName: COMPANY_DATA.NAME,
                })}
            />

            <GoogleSignInButton mode="signUp" />

            <AuthDivider />

            <View className="gap-3">
                <FormInput
                    label={t("RegisterPage.RegisterForm.nameLabel")}
                    error={sendMagicLinkMutation.fieldErrors.name}
                    className="h-11"
                    value={name}
                    onChangeText={setName}
                    placeholder={t("RegisterPage.RegisterForm.namePlaceholder")}
                    autoCapitalize="words"
                    autoComplete="name"
                    textContentType="name"
                    returnKeyType="next"
                    editable={!sendMagicLinkMutation.isPending}
                />

                <FormInput
                    label={t("RegisterPage.RegisterForm.emailLabel")}
                    error={sendMagicLinkMutation.fieldErrors.email}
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
                    editable={!sendMagicLinkMutation.isPending}
                    onSubmitEditing={handleCreateAccount}
                />

                <RegisterFormButton
                    isPending={sendMagicLinkMutation.isPending}
                    onPress={handleCreateAccount}
                />

                {/* The magic link request failed: about the whole form (name and email), so it goes under the button. */}
                {sendMagicLinkMutation.isError && (
                    <ErrorMessage
                        message={t("ErrorMessages.Auth.ACCOUNT_NOT_CREATED")}
                        className="text-center"
                    />
                )}

                {/* The link was sent: pressing the button again sends a new one. */}
                {sendMagicLinkMutation.isSuccess && sentMagicLinkValidatedInput && (
                    <MagicLinkSent email={sentMagicLinkValidatedInput.email} />
                )}
            </View>
        </View>
    );
}
