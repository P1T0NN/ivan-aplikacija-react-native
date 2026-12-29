// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { StripePageResponse } from "@/features/subscriptions/types/subscriptionsTypes";

/**
 * The owner starts paying for the organization: a link to Stripe's payment page. Opened by StripePageButton, never saved.
 * Nothing is refetched, because nothing is paid yet: checkOrganizationPayment does that later. `mutate(organizationId)`.
 * Rust answers 201; 404 if the user isn't a member, 403 if they aren't the owner, 409 if it already has a subscription
 * or is free, 503 if payments are off.
 */
export const createCheckoutSession = appMutationOptions({
    mutationFn: (organizationId: string) =>
        rustApiFetch<StripePageResponse>(RUST_API_ROUTE_PATHS.subscriptions.createCheckoutSession(organizationId), {
            method: "POST",
        }).match(
            (stripePageResponse) => stripePageResponse,
            throwAppError({
                403: "ErrorMessages.Subscriptions.OWNER_ONLY",
                409: "ErrorMessages.Subscriptions.ALREADY_SUBSCRIBED_OR_FREE",
                503: "ErrorMessages.Subscriptions.PAYMENTS_UNAVAILABLE",
            }),
        ),
});
