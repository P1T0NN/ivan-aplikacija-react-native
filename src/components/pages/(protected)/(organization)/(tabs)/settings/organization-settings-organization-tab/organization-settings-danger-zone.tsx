// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";
import { DangerZone } from "@/components/ui/custom-components/danger-zone/danger-zone";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { archiveOrganization } from "@/features/organizations/mutations/archiveOrganization";

// QUERIES
import { fetchOrganizationSubscriptionQuery } from "@/features/subscriptions/queries/fetchOrganizationSubscriptionQuery";
import { subscriptionsQueryKeys } from "@/features/subscriptions/data/subscriptionsQueryKeysData";

// UTILS
import { getBilledSubscription } from "@/features/subscriptions/utils/getBilledSubscription";

// The last section of Settings, owner only (the screen decides whether it shows): "Delete organization" in the
// Danger zone card, like Profile's. It asks first. It's archived, not gone: the owner can restore it from the
// Organizations list for 30 days. The question also says what happens to a running subscription.
export function OrganizationSettingsDangerZone() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    const organizationSubscriptionQuery = useQuery({
        queryKey: subscriptionsQueryKeys.organizationSubscription(organization.id),
        queryFn: () => fetchOrganizationSubscriptionQuery(organization.id),
    });
    const billedSubscription = getBilledSubscription(organizationSubscriptionQuery.data);

    // Paid for, and the owner didn't cancel it themselves: Rust cancels it, and turns it back on after a restore.
    const isSubscriptionPaused =
        (billedSubscription?.status === "active" || billedSubscription?.status === "trialing") &&
        !billedSubscription.cancelAtPeriodEnd;
    // The last payment failed: Rust cancels it for good.
    const isSubscriptionEnded = billedSubscription?.status === "past_due";

    let descriptionMessage = t(
        "OrganizationSettingsPage.OrganizationSettingsDangerZone.deleteOrganizationDescription",
    );

    if (isSubscriptionPaused) {
        descriptionMessage = `${descriptionMessage} ${t("OrganizationSettingsPage.OrganizationSettingsDangerZone.subscriptionPaused")}`;
    } else if (isSubscriptionEnded) {
        descriptionMessage = `${descriptionMessage} ${t("OrganizationSettingsPage.OrganizationSettingsDangerZone.subscriptionEnded")}`;
    }

    const archiveOrganizationMutation = useAppMutation(archiveOrganization, {
        successMessage: t(
            "OrganizationSettingsPage.OrganizationSettingsDangerZone.organizationDeleted",
            { organizationName: organization.name },
        ),
        // Back to the Organizations list, where it now shows dimmed with its countdown and a Restore button. Before
        // the refetch, so the organization's screens don't refetch and fail with 404 on the way out.
        onSuccess: () => router.dismissTo("/my-organizations"),
    });

    const handleArchiveOrganization = (close: () => void) => {
        archiveOrganizationMutation.mutate(organization.id, { onSuccess: close });
    };

    return (
        <DangerZone description={t("OrganizationSettingsPage.OrganizationSettingsDangerZone.description")}>
            <ConfirmActionButton
                label={t("OrganizationSettingsPage.OrganizationSettingsDangerZone.deleteOrganization")}
                title={t(
                    "OrganizationSettingsPage.OrganizationSettingsDangerZone.deleteOrganizationTitle",
                    { organizationName: organization.name },
                )}
                description={descriptionMessage}
                destructive
                // Until it's known what to say about the subscription.
                disabled={organizationSubscriptionQuery.isPending}
                mutation={archiveOrganizationMutation}
                onConfirm={handleArchiveOrganization}
            />
        </DangerZone>
    );
}
