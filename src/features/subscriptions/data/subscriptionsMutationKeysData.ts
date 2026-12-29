// Mutation keys, so a component can tell with `useIsMutating({ mutationKey })` that a request runs, also when another
// component (or an earlier copy of itself) started it.
export const subscriptionsMutationKeys = {
    // Waiting for one organization's payment to arrive, after coming back from Stripe.
    checkOrganizationPayment: (organizationId: string) =>
        ["subscriptions", "check-payment", organizationId] as const,
};
