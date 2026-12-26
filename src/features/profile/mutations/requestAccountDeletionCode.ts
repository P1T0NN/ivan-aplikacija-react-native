// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import i18n from "@/lib/i18n";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

/**
 * Step 1 of deleting the account: Rust emails the signed-in user a 6-digit code, in the app's language. Asking again
 * sends a new code and the old one stops working.
 * Rust answers 204; 409 if they still own an organization or lead a team (the screen already checked, so only if that
 * changed), 429 when asked too often, 500 if the email couldn't be sent.
 */
export const requestAccountDeletionCode = appMutationOptions({
    mutationFn: () =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.user.requestAccountDeletionCode, {
            method: "POST",
            body: { locale: i18n.language },
        }).match(
            () => undefined,
            throwAppError({
                409: "ErrorMessages.Profile.OWNS_ORGANIZATIONS_OR_LEADS_TEAMS",
            }),
        ),
});
