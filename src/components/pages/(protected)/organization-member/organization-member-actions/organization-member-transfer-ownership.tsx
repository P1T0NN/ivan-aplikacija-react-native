// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { transferOrganizationOwnership } from "@/features/organizations/mutations/transferOrganizationOwnership";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberTransferOwnershipProps = {
    organizationId: string;
    member: OrganizationMember;
};

// "Transfer ownership": makes this member the owner, after an "Are you sure?". The old owner gets the default role.
export function OrganizationMemberTransferOwnership({
    organizationId,
    member,
}: OrganizationMemberTransferOwnershipProps) {
    const { t } = useTranslation();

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
            description={t(
                "OrganizationMemberPage.OrganizationMemberTransferOwnership.transferOwnershipDescription",
            )}
            isPending={transferOwnershipMutation.isPending}
            errorMessage={transferOwnershipMutation.errorMessage}
            onOpen={transferOwnershipMutation.reset}
            onConfirm={handleTransferOwnership}
        />
    );
}
