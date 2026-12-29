// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { archiveOrganization } from "@/features/organizations/mutations/archiveOrganization";

// TYPES
import type { MyOrganization } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationCardDeleteButtonProps = {
    organization: MyOrganization;
};

// "Delete" on a locked organization's card, for its owner: they can't open its Settings, where deleting normally is.
// Asks first. It's archived, not gone: once the list refreshes, the card shows its countdown and Restore.
export function MyOrganizationCardDeleteButton({ organization }: MyOrganizationCardDeleteButtonProps) {
    const { t } = useTranslation();

    // The only reason with a subscription that still exists: Rust cancels it too.
    const hasSubscription = organization.lockReason === "payment_past_due";
    const descriptionMessage = hasSubscription
        ? t("MyOrganizationsPage.MyOrganizationCardDeleteButton.deleteSubscribedDescription")
        : t("MyOrganizationsPage.MyOrganizationCardDeleteButton.deleteDescription");

    const archiveOrganizationMutation = useAppMutation(archiveOrganization, {
        successMessage: t("MyOrganizationsPage.MyOrganizationCardDeleteButton.organizationDeleted", {
            organizationName: organization.name,
        }),
    });

    const handleArchiveOrganization = (close: () => void) => {
        archiveOrganizationMutation.mutate(organization.id, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            label={t("MyOrganizationsPage.MyOrganizationCardDeleteButton.delete")}
            title={t("MyOrganizationsPage.MyOrganizationCardDeleteButton.deleteTitle", {
                organizationName: organization.name,
            })}
            description={descriptionMessage}
            destructive
            triggerVariant="outline"
            triggerSize="sm"
            mutation={archiveOrganizationMutation}
            onConfirm={handleArchiveOrganization}
        />
    );
}
