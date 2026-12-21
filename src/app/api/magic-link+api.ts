// LIBRARIES
import { auth } from "@/lib/betterAuth/server/auth";

/**
 * The link in the magic link email: `/api/magic-link?token=…&callbackURL=<app deep link>`.
 *
 * Email apps only make http(s) links clickable, so the email can't link to the app directly. This route
 * forwards the phone to the app's deep link with the token, and the app's `/magic-link` screen signs in
 * with it. (Better Auth's own verify link would sign in the browser instead of the app.)
 */
export async function GET(request: Request) {
    const searchParams = new URL(request.url).searchParams;
    const token = searchParams.get("token");
    const callbackURL = searchParams.get("callbackURL");

    const authContext = await auth.$context;
    // Same trustedOrigins check Better Auth ran when it sent the link, so this can't redirect anywhere else.
    const isAppLink =
        callbackURL !== null &&
        URL.canParse(callbackURL) &&
        authContext.isTrustedOrigin(callbackURL);

    if (!token || !isAppLink) {
        return new Response(null, { status: 400 });
    }

    const appLink = new URL(callbackURL);
    appLink.searchParams.set("token", token);

    return Response.redirect(appLink.toString(), 302);
}
