// TYPES
import type { OrganizationSubscription } from "@/features/subscriptions/types/subscriptionsTypes";

// The subscription's details, only when there is something to say about money: null while it loads, for everyone but the
// owner, while payments are off, and for a free organization.
export function getBilledSubscription(organizationSubscription: OrganizationSubscription | undefined) {
    if (!organizationSubscription?.paymentsEnabled) return null;

    const { details } = organizationSubscription;

    return details === null || details.isFree ? null : details;
}
