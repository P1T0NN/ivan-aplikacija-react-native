// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { StripePageResponse } from "@/features/subscriptions/types/subscriptionsTypes";

/**
 * The owner manages the payment: a link to Stripe's page for changing the card, the invoices and cancelling. The link
 * signs the owner in there, so it's opened right away by StripePageButton and never saved. `mutate(organizationId)`.
 * Rust answers 201; 404 if nobody ever started paying (or the user isn't a member), 403 if they aren't the owner, 503
 * if Stripe isn't set up.
 */
export const createBillingPortalSession = appMutationOptions({
    mutationFn: (organizationId: string) =>
        rustApiFetch<StripePageResponse>(
            RUST_API_ROUTE_PATHS.subscriptions.createBillingPortalSession(organizationId),
            { method: "POST" },
        ).match(
            (stripePageResponse) => stripePageResponse,
            throwAppError({
                403: "ErrorMessages.Subscriptions.OWNER_ONLY",
                404: "ErrorMessages.Subscriptions.NO_SUBSCRIPTION",
                503: "ErrorMessages.Subscriptions.PAYMENTS_UNAVAILABLE",
            }),
        ),
});
