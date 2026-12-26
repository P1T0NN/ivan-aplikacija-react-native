// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { transferOrganizationOwnership } from "@/features/organizations/mutations/transferOrganizationOwnership";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberTransferOwnershipProps = {
    member: OrganizationMember;
};

// "Transfer ownership": makes this member the owner, after an "Are you sure?". The old owner gets the default role.
export function OrganizationMemberTransferOwnership({ member }: OrganizationMemberTransferOwnershipProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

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
            mutation={transferOwnershipMutation}
            onConfirm={handleTransferOwnership}
        />
    );
}
