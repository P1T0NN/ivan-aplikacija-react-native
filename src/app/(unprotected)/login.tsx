// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { AuthHeader } from "@/features/auth/components/auth-header/auth-header";
import { AuthSwitchLink } from "@/features/auth/components/auth-switch-link/auth-switch-link";
import { LoginForm } from "@/components/pages/(unprotected)/login/login-form";

export default function LoginPage() {
    const { t } = useTranslation();

    return (
        <KeyboardFormLayout>
            <AuthHeader />

            <LoginForm />

            <AuthSwitchLink
                prompt={t("LoginPage.noAccount")}
                actionLabel={t("LoginPage.signUp")}
                href="/register"
            />
        </KeyboardFormLayout>
    );
}
