// LIBRARIES
import { ResultAsync } from "neverthrow";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// CONFIG
import { PAYMENT_CHECK_ATTEMPTS, PAYMENT_CHECK_INTERVAL_MS } from "@/features/subscriptions/config";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";
import { fetchOrganizationSubscriptionQuery } from "@/features/subscriptions/queries/fetchOrganizationSubscriptionQuery";

// UTILS
import { getErrorStatus } from "@/features/errors/utils/getErrorMessageKey";

// TYPES
import type { OrganizationSubscription, StripePage } from "@/features/subscriptions/types/subscriptionsTypes";

type CheckOrganizationPaymentInput = {
    organizationId: string;
    // The page the user comes back from.
    stripePage: StripePage;
};

// Whether Rust already knows about what the user did at Stripe. An organization can also be paid for while it's still
// open (during its trial): then it's the end date that goes away. The portal doesn't always change something, so an open
// organization is enough there.
function hasPaymentArrived({ isLocked, details }: OrganizationSubscription, stripePage: StripePage) {
    if (isLocked) return false;

    return stripePage === "portal" || !details?.locksAt;
}

/**
 * After coming back from Stripe: asks Rust every 2 seconds, for about 20, until the organization is paid for. Coming back
 * proves nothing (the user may have cancelled) and Rust hears about a payment a few seconds later, from Stripe.
 * Resolves to whether the payment arrived. Not an error if it didn't. Afterwards the organizations and their
 * subscriptions are refetched either way. `mutate({ organizationId, stripePage })`.
 * A lost connection is tried again too, because the first request after coming back to the app often fails.
 */
export const checkOrganizationPayment = appMutationOptions({
    mutationFn: async ({ organizationId, stripePage }: CheckOrganizationPaymentInput) => {
        for (let attempt = 1; attempt <= PAYMENT_CHECK_ATTEMPTS; attempt++) {
            const isLastAttempt = attempt === PAYMENT_CHECK_ATTEMPTS;

            const organizationSubscriptionResult = await ResultAsync.fromPromise(
                fetchOrganizationSubscriptionQuery(organizationId),
                (error) => error,
            );

            if (organizationSubscriptionResult.isErr()) {
                const { error } = organizationSubscriptionResult;
                const isRefusedByRust = getErrorStatus(error) !== undefined;

                if (isRefusedByRust || isLastAttempt) throw error;
            } else if (hasPaymentArrived(organizationSubscriptionResult.value, stripePage)) {
                return true;
            }

            if (!isLastAttempt) {
                await new Promise((resolve) => setTimeout(resolve, PAYMENT_CHECK_INTERVAL_MS));
            }
        }

        return false;
    },
    invalidates: () => organizationsQueryKeys.organizations(),
});
