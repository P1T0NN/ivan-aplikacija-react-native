// DATA
import { SUBSCRIPTION_STATUS_STRIPE_PAGES } from "@/features/subscriptions/data/subscriptionStatusStripePagesData";

// TYPES
import type { StripePage, SubscriptionStatus } from "@/features/subscriptions/types/subscriptionsTypes";

// Which of Stripe's pages the owner needs: "portal" while a subscription exists, "checkout" to start one. null as status:
// nobody ever paid for the organization.
export function getStripePageForStatus(status: SubscriptionStatus | null): StripePage {
    return status === null ? "checkout" : SUBSCRIPTION_STATUS_STRIPE_PAGES[status];
}
