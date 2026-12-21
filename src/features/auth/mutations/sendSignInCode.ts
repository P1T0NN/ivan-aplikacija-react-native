// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import { APP_LOCALE_HEADER } from "@/lib/betterAuth/config";
import i18n from "@/lib/i18n";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// SCHEMAS
import { loginSchema } from "@/features/auth/schemas/loginSchema";
import { registerSchema } from "@/features/auth/schemas/registerSchema";

type SendSignInCodeInput = {
    email: string;
    // Only from the sign-up form. Not sent here: signInWithCode passes it when the account is created.
    name?: string;
};

/**
 * Emails a 6-digit sign-in code (sent by the Rust server, in the app's language). The same code signs in and signs
 * up: an email without an account gets one when the code is entered (signInWithCode). Sending again replaces the code.
 */
function sendSignInCodeMutationFn({ email }: SendSignInCodeInput) {
    return authClient.emailOtp.sendVerificationOtp({
        email,
        type: "sign-in",
        fetchOptions: { throw: true, headers: { [APP_LOCALE_HEADER]: i18n.language } },
    });
}

// The login form: `mutate({ email })`.
export const sendLoginSignInCode = appMutationOptions({
    mutationFn: sendSignInCodeMutationFn,
    schema: loginSchema,
});

// The register form: `mutate({ name, email })`; the name is checked here and used once the code is entered.
export const sendRegisterSignInCode = appMutationOptions({
    mutationFn: sendSignInCodeMutationFn,
    schema: registerSchema,
});
