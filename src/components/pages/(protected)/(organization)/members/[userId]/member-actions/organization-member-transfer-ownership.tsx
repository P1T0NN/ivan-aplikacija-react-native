// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { transferOrganizationOwnership } from "@/features/organizations/mutations/transferOrganizationOwnership";

// QUERIES
import { fetchOrganizationSubscriptionQuery } from "@/features/subscriptions/queries/fetchOrganizationSubscriptionQuery";
import { subscriptionsQueryKeys } from "@/features/subscriptions/data/subscriptionsQueryKeysData";

// UTILS
import { formatLongDate } from "@/utils/formatLongDate";
import { getBilledSubscription } from "@/features/subscriptions/utils/getBilledSubscription";
import { getStripePageForStatus } from "@/features/subscriptions/utils/getStripePageForStatus";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberTransferOwnershipProps = {
    member: OrganizationMember;
};

// "Transfer ownership": makes this member the owner, after an "Are you sure?". The old owner gets the default role.
// Only the owner sees it, so the question can say what happens to the payment: the old owner's card is disconnected, the
// time that is already paid for stays, and then the new owner has to pay.
export function OrganizationMemberTransferOwnership({ member }: OrganizationMemberTransferOwnershipProps) {
    const { t, i18n } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const organizationSubscriptionQuery = useQuery({
        queryKey: subscriptionsQueryKeys.organizationSubscription(organizationId),
        queryFn: () => fetchOrganizationSubscriptionQuery(organizationId),
    });
    const billedSubscription = getBilledSubscription(organizationSubscriptionQuery.data);

    const descriptionMessages = [
        t("OrganizationMemberPage.OrganizationMemberTransferOwnership.transferOwnershipDescription"),
    ];

    if (billedSubscription) {
        const { status, locksAt, currentPeriodEnd } = billedSubscription;

        const hasSubscription = getStripePageForStatus(status) === "portal";
        // Until when it stays open for the new owner. No locksAt: it's paid for, and stays open until that month ends.
        const paidUntil = locksAt ?? currentPeriodEnd;

        if (hasSubscription) {
            descriptionMessages.push(
                t("OrganizationMemberPage.OrganizationMemberTransferOwnership.cardNotCharged"),
            );
        }

        descriptionMessages.push(
            paidUntil === null
                ? t("OrganizationMemberPage.OrganizationMemberTransferOwnership.newOwnerPays", {
                      memberName: member.name,
                  })
                : t("OrganizationMemberPage.OrganizationMemberTransferOwnership.newOwnerPaysBefore", {
                      memberName: member.name,
                      date: formatLongDate(paidUntil, i18n.language),
                  }),
        );
    }

    const descriptionMessage = descriptionMessages.join(" ");

    const transferOwnershipMutation = useAppMutation(transferOrganizationOwnership, {
        successMessage: t(
            "OrganizationMemberPage.OrganizationMemberTransferOwnership.ownershipTransferred",
            { memberName: member.name },
        ),
    });

    const handleTransferOwnership = (close: () => void) => {
        transferOwnershipMutation.mutate(
            { organizationId, userId: member.userId },
            { onSuccess: close },
        );
    };

    return (
        <ConfirmActionButton
            label={t(
                "OrganizationMemberPage.OrganizationMemberTransferOwnership.transferOwnership",
            )}
            title={t(
                "OrganizationMemberPage.OrganizationMemberTransferOwnership.transferOwnershipTitle",
                { memberName: member.name },
            )}
            description={descriptionMessage}
            // Until it's known what to say about the payment.
            disabled={organizationSubscriptionQuery.isPending}
            mutation={transferOwnershipMutation}
            onConfirm={handleTransferOwnership}
        />
    );
}
