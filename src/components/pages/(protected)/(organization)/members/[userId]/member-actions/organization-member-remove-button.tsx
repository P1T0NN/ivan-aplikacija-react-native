// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { removeOrganizationMember } from "@/features/organizations/mutations/removeOrganizationMember";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberRemoveButtonProps = {
    member: OrganizationMember;
};

// "Remove from organization": red, after an "Are you sure?". Once Rust removed them, back to the members
// list.
export function OrganizationMemberRemoveButton({ member }: OrganizationMemberRemoveButtonProps) {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    const removeMemberMutation = useAppMutation(removeOrganizationMember, {
        successMessage: t("OrganizationMemberPage.OrganizationMemberRemoveButton.memberRemoved", {
            memberName: member.name,
        }),
        // Back to the members list before the refetch, so this page doesn't refetch the removed member and fail with 404.
        onSuccess: () => router.back(),
    });

    const handleRemoveMember = (close: () => void) => {
        removeMemberMutation.mutate(
            { organizationId: organization.id, userId: member.userId },
            { onSuccess: close },
        );
    };

    return (
        <ConfirmActionButton
            label={t("OrganizationMemberPage.OrganizationMemberRemoveButton.removeMember")}
            title={t("OrganizationMemberPage.OrganizationMemberRemoveButton.removeMemberTitle", {
                memberName: member.name,
                organizationName: organization.name,
            })}
            description={t(
                "OrganizationMemberPage.OrganizationMemberRemoveButton.removeMemberDescription",
            )}
            destructive
            mutation={removeMemberMutation}
            onConfirm={handleRemoveMember}
        />
    );
}
