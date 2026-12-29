// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { StripePageButton } from "@/features/subscriptions/components/stripe-page-button/stripe-page-button";

// CONFIG
import { TRIAL_WARNING_IN_DAYS } from "@/features/subscriptions/config";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchOrganizationSubscriptionQuery } from "@/features/subscriptions/queries/fetchOrganizationSubscriptionQuery";
import { subscriptionsQueryKeys } from "@/features/subscriptions/data/subscriptionsQueryKeysData";

// UTILS
import { formatLongDate } from "@/utils/formatLongDate";
import { getBilledSubscription } from "@/features/subscriptions/utils/getBilledSubscription";
import { getStripePageForStatus } from "@/features/subscriptions/utils/getStripePageForStatus";
import { getTrialDaysLeft } from "@/features/subscriptions/utils/getTrialDaysLeft";

// The organization's subscription, owner only (the screen decides whether it shows): until when it's open if it will lock
// (for a free trial the days that are left, calm until the last few), and "Pay" or "Manage billing", which open Stripe. Nothing shows while payments are off or for a free organization, and so
// nothing while loading either: until Rust answers, it isn't known whether this section exists.
export function OrganizationSettingsSubscription() {
    const { t, i18n } = useTranslation();
    const theme = THEME[useColorScheme()];

    const organization = useCurrentOrganization();

    const organizationSubscriptionQuery = useQuery({
        queryKey: subscriptionsQueryKeys.organizationSubscription(organization.id),
        queryFn: () => fetchOrganizationSubscriptionQuery(organization.id),
    });
    const hasFailedToLoad = organizationSubscriptionQuery.isError && !organizationSubscriptionQuery.data;

    if (hasFailedToLoad) {
        return (
            <SectionCard title={t("OrganizationSettingsPage.OrganizationSettingsSubscription.title")}>
                <ErrorComponent query={organizationSubscriptionQuery} />
            </SectionCard>
        );
    }

    const billedSubscription = getBilledSubscription(organizationSubscriptionQuery.data);

    if (!billedSubscription) return null;

    const { status, locksAt, locksAtReason, cancelAtPeriodEnd } = billedSubscription;

    const trialDaysLeft = getTrialDaysLeft(locksAt, locksAtReason, organizationSubscriptionQuery.dataUpdatedAt);
    const isCalm = trialDaysLeft !== null && trialDaysLeft > TRIAL_WARNING_IN_DAYS;

    const stripePage = getStripePageForStatus(status);
    const isCheckout = stripePage === "checkout";
    const buttonLabel = isCheckout
        ? t("SubscriptionsData.pay")
        : t("OrganizationSettingsPage.OrganizationSettingsSubscription.manageBilling");

    let descriptionMessage = isCheckout
        ? t("OrganizationSettingsPage.OrganizationSettingsSubscription.payDescription")
        : t("OrganizationSettingsPage.OrganizationSettingsSubscription.manageBillingDescription");

    let locksAtLabel: string | null = null;

    if (trialDaysLeft !== null) {
        locksAtLabel = t("OrganizationSettingsPage.OrganizationSettingsSubscription.trialDaysLeft", {
            count: trialDaysLeft,
        });
    } else if (locksAt !== null) {
        locksAtLabel = t("OrganizationSettingsPage.OrganizationSettingsSubscription.openUntil", {
            date: formatLongDate(locksAt, i18n.language),
        });
    }

    if (trialDaysLeft !== null && locksAt !== null) {
        descriptionMessage = t("OrganizationSettingsPage.OrganizationSettingsSubscription.trialDescription", {
            date: formatLongDate(locksAt, i18n.language),
        });
    } else if (cancelAtPeriodEnd && locksAt !== null) {
        descriptionMessage = t("OrganizationSettingsPage.OrganizationSettingsSubscription.cancelledDescription");
    } else if (status === "past_due") {
        descriptionMessage = t("OrganizationSettingsPage.OrganizationSettingsSubscription.pastDueDescription");
    }

    return (
        <SectionCard
            title={t("OrganizationSettingsPage.OrganizationSettingsSubscription.title")}
            className="gap-4 p-4"
        >
            <View className="gap-1">
                {locksAtLabel !== null && (
                    <View className="flex-row items-center gap-2">
                        {isCalm ? (
                            <SymbolView
                                name={{ ios: "gift.fill", android: "redeem" }}
                                size={16}
                                tintColor={theme.primary}
                            />
                        ) : (
                            <SymbolView
                                name={{ ios: "exclamationmark.triangle.fill", android: "warning" }}
                                size={16}
                                tintColor={theme.destructive}
                            />
                        )}
                        <Text className="flex-1 font-medium">{locksAtLabel}</Text>
                    </View>
                )}

                <Text variant="muted">{descriptionMessage}</Text>
            </View>

            <StripePageButton
                organizationId={organization.id}
                stripePage={stripePage}
                label={buttonLabel}
                // The portal is also for invoices and cancelling, so there may be no payment to check.
                isPaymentExpected={isCheckout}
            />
        </SectionCard>
    );
}
