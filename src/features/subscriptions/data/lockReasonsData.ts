// TYPES
import type { LockReason, StripePage } from "@/features/subscriptions/types/subscriptionsTypes";

// What the owner of a locked organization sees for each reason, with translation keys (not translated text: the
// component translates them while rendering), and which of Stripe's pages opens it again.
// A failed payment opens the portal: the subscription still exists, so the card must be fixed there (checkout would
// answer 409).
export const LOCK_REASONS = {
    payment_needed: {
        label: "SubscriptionsData.paymentNeeded",
        buttonLabel: "SubscriptionsData.pay",
        stripePage: "checkout",
    },
    trial_ended: {
        label: "SubscriptionsData.trialEnded",
        buttonLabel: "SubscriptionsData.pay",
        stripePage: "checkout",
    },
    payment_past_due: {
        label: "SubscriptionsData.paymentPastDue",
        buttonLabel: "SubscriptionsData.renew",
        stripePage: "portal",
    },
    subscription_ended: {
        label: "SubscriptionsData.subscriptionEnded",
        buttonLabel: "SubscriptionsData.renew",
        stripePage: "checkout",
    },
} as const satisfies Record<
    LockReason,
    {
        label: `SubscriptionsData.${string}`;
        buttonLabel: `SubscriptionsData.${string}`;
        stripePage: StripePage;
    }
>;
