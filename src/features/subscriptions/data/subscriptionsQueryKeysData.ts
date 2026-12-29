// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// Every subscriptions query key.
export const subscriptionsQueryKeys = {
    // One organization's subscription (fetchOrganizationSubscriptionQuery). Under organization(id), so it's refreshed with
    // the organization, and after coming back from Stripe (checkOrganizationPayment).
    organizationSubscription: (organizationId: string) =>
        [...organizationsQueryKeys.organization(organizationId), "subscription"] as const,
};
