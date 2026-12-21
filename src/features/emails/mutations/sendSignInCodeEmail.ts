// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

type SendSignInCodeEmailParams = {
    email: string;
    // The 6-digit sign-in code.
    code: string;
    // How long the code works, written in the email.
    expiresInMinutes: number;
    // Language of the email, e.g. "en". The Rust server falls back to English when it's missing or unknown.
    locale?: string;
};

/**
 * Asks the Rust server to email a sign-in code (sent through Resend). Server-only: Better Auth's emailOTP plugin calls
 * it. Throws on failure: Better Auth then returns an error to the app instead of pretending the email went out.
 */
export async function sendSignInCodeEmail({
    email,
    code,
    expiresInMinutes,
    locale,
}: SendSignInCodeEmailParams): Promise<void> {
    const result = await rustApiFetch<null>(RUST_API_ROUTE_PATHS.emails.sendSignInCode, {
        method: "POST",
        body: { email, code, expiresInMinutes, locale },
    });

    if (result.isErr()) {
        throw new Error(`Sign-in code email failed: ${result.error.message}`, {
            cause: result.error,
        });
    }
}
