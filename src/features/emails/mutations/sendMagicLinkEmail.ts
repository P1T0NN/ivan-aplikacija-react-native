// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

type SendMagicLinkEmailParams = {
    email: string;
    url: string;
    // Language of the email, e.g. "en". The Rust server falls back to English when it's missing or unknown.
    locale?: string;
};

/**
 * Asks the Rust server to email the magic link (sent through Resend). Server-only.
 * Throws on failure: Better Auth's `sendMagicLink` expects a throw, and then returns an error to the app
 * instead of pretending the email went out.
 */
export async function sendMagicLinkEmail({
    email,
    url,
    locale,
}: SendMagicLinkEmailParams): Promise<void> {
    const result = await rustApiFetch<string>(RUST_API_ROUTE_PATHS.emails.sendMagicLink, {
        method: "POST",
        body: { email, url, locale },
    });

    if (result.isErr()) {
        throw new Error(`Magic link email failed: ${result.error.message}`, {
            cause: result.error,
        });
    }
}
