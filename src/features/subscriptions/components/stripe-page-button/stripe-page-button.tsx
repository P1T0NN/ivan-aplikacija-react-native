// EXPO IMPORTS
import * as Linking from "expo-linking";

// LIBRARIES
import { useIsMutating } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

// DATA
import { subscriptionsMutationKeys } from "@/features/subscriptions/data/subscriptionsMutationKeysData";

// MUTATIONS
import { checkOrganizationPayment } from "@/features/subscriptions/mutations/checkOrganizationPayment";
import { createBillingPortalSession } from "@/features/subscriptions/mutations/createBillingPortalSession";
import { createCheckoutSession } from "@/features/subscriptions/mutations/createCheckoutSession";

// UTILS
import { onNextAppActive } from "@/utils/onNextAppActive";

// TYPES
import type { ButtonProps } from "@/components/ui/button";
import type { StripePage } from "@/features/subscriptions/types/subscriptionsTypes";

type StripePageButtonProps = {
    // Not from useCurrentOrganization: a locked organization can't be opened, so it's paid for from outside.
    organizationId: string;
    stripePage: StripePage;
    // Already translated, e.g. "Pay", "Renew".
    label: string;
    size?: ButtonProps["size"];
    // False when the user may open Stripe for something else, e.g. their invoices: coming back then only shows the spinner,
    // without "Checking your payment".
    isPaymentExpected?: boolean;
    // Once Rust confirmed the payment and everything is refetched, e.g. to leave the screen. Not called if this button is
    // gone by then.
    onPaymentArrived?: () => void;
};

// Opens one of Stripe's pages for an organization. Only for its owner: whoever shows it checks that.
// Every tap asks Rust for a new link. It opens in the phone's real browser, not the in-app one the rest of the app
// uses, because paying has to happen outside the app.
// Once the user is back in the app, it says "Checking your payment" until Rust knows about it (about 20 seconds at most).
export function StripePageButton({
    organizationId,
    stripePage,
    label,
    size,
    isPaymentExpected = true,
    onPaymentArrived,
}: StripePageButtonProps) {
    const { t } = useTranslation();

    const mutationKey = subscriptionsMutationKeys.checkOrganizationPayment(organizationId);
    // By key, not the mutation's own isPending: the check goes on if this button is gone and shown again meanwhile.
    const isCheckingPayment = useIsMutating({ mutationKey }) > 0;

    const checkOrganizationPaymentMutation = useAppMutation(checkOrganizationPayment, {
        mutationKey,
        // The organization opening is the feedback.
        successMessage: null,
        onSuccess: (hasPaymentArrived) => {
            if (!hasPaymentArrived) toast.info(t("SubscriptionsFeature.StripePageButton.noPaymentYet"));
        },
    });

    const handleCheckPayment = () => {
        checkOrganizationPaymentMutation.mutate(
            { organizationId, stripePage },
            {
                onSuccess: (hasPaymentArrived) => {
                    if (hasPaymentArrived) onPaymentArrived?.();
                },
            },
        );
    };

    const createStripePageSession =
        stripePage === "checkout" ? createCheckoutSession : createBillingPortalSession;

    const createStripePageSessionMutation = useAppMutation(createStripePageSession, {
        // Stripe's page opening is the feedback.
        successMessage: null,
        onSuccess: async ({ url }) => {
            const cancelCheck = onNextAppActive(handleCheckPayment);

            try {
                await Linking.openURL(url);
            } catch (error) {
                // The phone couldn't open the link: nothing to check. Thrown again, so the error toast shows.
                cancelCheck();
                throw error;
            }
        },
    });

    const isPending = createStripePageSessionMutation.isPending || isCheckingPayment;
    const isCheckingShown = isCheckingPayment && isPaymentExpected;
    const buttonLabel = isCheckingShown
        ? t("SubscriptionsFeature.StripePageButton.checkingPayment")
        : label;

    const handleOpenStripePage = () => {
        createStripePageSessionMutation.mutate(organizationId);
    };

    return (
        <Button size={size} disabled={isPending} onPress={handleOpenStripePage}>
            {isPending && <Spinner />}
            <Text>{buttonLabel}</Text>
        </Button>
    );
}
