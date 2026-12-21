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
import { LoginFormButton } from "@/components/pages/(unprotected)/login/login-form-button";

// MUTATIONS
import { sendLoginMagicLink } from "@/features/auth/mutations/sendMagicLink";

// The sign-in form: Google, or an email for a magic link. Once the link is sent it shows MagicLinkSent in its place.
export function LoginForm() {
    const { t } = useTranslation();

    const [email, setEmail] = useState("");

    const sendMagicLinkMutation = useAppMutation(sendLoginMagicLink, {
        // MagicLinkSent under the button is the feedback.
        successMessage: null,
    });

    // The validated input the link was sent with (email trimmed and lowercased).
    const sentMagicLinkValidatedInput = sendMagicLinkMutation.variables;

    const handleSendMagicLink = () => {
        sendMagicLinkMutation.mutate({ email });
    };

    return (
        <View className="gap-6">
            <AuthTitle
                title={t("LoginPage.LoginForm.title")}
                subtitle={t("LoginPage.LoginForm.subtitle", { companyName: COMPANY_DATA.NAME })}
            />

            <GoogleSignInButton mode="signIn" />

            <AuthDivider />

            <View className="gap-3">
                <FormInput
                    label={t("LoginPage.LoginForm.emailLabel")}
                    error={sendMagicLinkMutation.fieldErrors.email}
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
                    editable={!sendMagicLinkMutation.isPending}
                    onSubmitEditing={handleSendMagicLink}
                />

                <LoginFormButton
                    isPending={sendMagicLinkMutation.isPending}
                    onPress={handleSendMagicLink}
                />

                {/* The magic link request failed. */}
                {sendMagicLinkMutation.isError && (
                    <ErrorMessage
                        message={t("ErrorMessages.Auth.MAGIC_LINK_NOT_SENT")}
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
