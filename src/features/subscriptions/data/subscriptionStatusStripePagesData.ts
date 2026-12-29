// TYPES
import type { StripePage, SubscriptionStatus } from "@/features/subscriptions/types/subscriptionsTypes";

// Which of Stripe's pages the owner needs for each status. While a subscription exists, paid or not, it's managed in the
// portal: checkout would answer 409, so nobody pays twice. Otherwise they start paying.
export const SUBSCRIPTION_STATUS_STRIPE_PAGES: Record<SubscriptionStatus, StripePage> = {
    active: "portal",
    trialing: "portal",
    past_due: "portal",
    unpaid: "portal",
    paused: "portal",
    canceled: "checkout",
    incomplete: "checkout",
    incomplete_expired: "checkout",
};
