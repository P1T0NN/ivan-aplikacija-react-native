// Why an organization is locked (Rust's LockReason). Only its owner ever gets it: members must not learn that it's
// about money.
export type LockReason = "payment_needed" | "trial_ended" | "payment_past_due" | "subscription_ended";

// Why an open organization will lock at its locksAt (Rust's LocksAtReason). Only for its owner, like LockReason.
// "trial" is the owner's own free trial. "previous_owner" is the time left from before the ownership was transferred: a
// trial or a month that was paid for.
export type LocksAtReason = "trial" | "payment_past_due" | "subscription_cancelled" | "previous_owner";

// What the next organization the user creates gets (Rust's NewOrganizationAccess). "free": payments are off.
// "needs_payment": their free trial is already used, so it's locked until they pay.
export type NewOrganizationAccess = "free" | "trial" | "needs_payment";

// Where a subscription stands, in Stripe's own words (Rust's SubscriptionStatus).
export type SubscriptionStatus =
    | "incomplete"
    | "incomplete_expired"
    | "trialing"
    | "active"
    | "past_due"
    | "canceled"
    | "unpaid"
    | "paused";

// The body of GET /organizations/{organizationId}/subscription. Dates arrive as ISO 8601 strings.
export type OrganizationSubscription = {
    // False: nobody pays for anything, so nothing about paying is shown.
    paymentsEnabled: boolean;
    isLocked: boolean;
    // Only for the owner, null for everyone else.
    details: {
        // This organization never has to be paid for.
        isFree: boolean;
        // null while it's open.
        lockReason: LockReason | null;
        // When an open one will lock unless the owner pays. null if nothing is planned.
        locksAt: string | null;
        // null exactly when locksAt is.
        locksAtReason: LocksAtReason | null;
        trialEndsAt: string | null;
        // null if nobody ever paid for it.
        status: SubscriptionStatus | null;
        currentPeriodEnd: string | null;
        // The owner cancelled: it ends at currentPeriodEnd.
        cancelAtPeriodEnd: boolean;
    } | null;
};

// Stripe's pages the owner can open: "checkout" to start paying, "portal" to change the card, see invoices or cancel.
export type StripePage = "checkout" | "portal";

// The body of POST /organizations/{organizationId}/subscription/checkout and .../subscription/portal.
export type StripePageResponse = {
    url: string;
};
