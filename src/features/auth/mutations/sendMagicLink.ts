// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";
import i18n from "@/lib/i18n";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// SCHEMAS
import { loginSchema } from "@/features/auth/schemas/loginSchema";
import { registerSchema } from "@/features/auth/schemas/registerSchema";

type SendMagicLinkInput = {
    email: string;
    // Only used when the email has no account yet (sign-up). Better Auth ignores it otherwise.
    name?: string;
};

/**
 * Emails a sign-in link (sent by the Rust server, in the app's language). The same call signs in and
 * signs up: an email without an account gets one when the link is opened.
 * The link opens the app at `/magic-link`, which finishes the sign-in.
 */
function sendMagicLink({ email, name }: SendMagicLinkInput) {
    return authClient.signIn.magicLink({
        email,
        name,
        // The Expo plugin turns this into the app's deep link (exp://… in Expo Go).
        callbackURL: "/magic-link",
        metadata: { locale: i18n.language },
        fetchOptions: { throw: true },
    });
}

// The login form: `mutate({ email })`.
export const sendLoginMagicLink = appMutationOptions({
    mutationFn: sendMagicLink,
    schema: loginSchema,
});

// The register form: `mutate({ name, email })`; the name is used if the account is new.
export const sendRegisterMagicLink = appMutationOptions({
    mutationFn: sendMagicLink,
    schema: registerSchema,
});
