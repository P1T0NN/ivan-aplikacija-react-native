// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { AuthHeader } from "@/features/auth/components/auth-header/auth-header";
import { AuthSwitchLink } from "@/features/auth/components/auth-switch-link/auth-switch-link";
import { RegisterForm } from "@/components/pages/(unprotected)/register/register-form";

export default function RegisterPage() {
    const { t } = useTranslation();

    return (
        <KeyboardFormLayout>
            <AuthHeader />

            <RegisterForm />

            <AuthSwitchLink
                prompt={t("RegisterPage.haveAccount")}
                actionLabel={t("RegisterPage.signIn")}
                href="/login"
            />
        </KeyboardFormLayout>
    );
}
