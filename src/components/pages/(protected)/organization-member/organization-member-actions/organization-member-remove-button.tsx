// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useOptimisticMutation } from "@/lib/tanstackQuery/useOptimisticMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { removeOrganizationMember } from "@/features/organizations/mutations/removeOrganizationMember";

// TYPES
import type {
    OrganizationDetails,
    OrganizationMember,
} from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberRemoveButtonProps = {
    organization: OrganizationDetails;
    member: OrganizationMember;
};

// "Remove from organization": red, after an "Are you sure?". Then straight back to the members list, without the
// member, while Rust removes them; if Rust refuses, they come back with an error toast.
export function OrganizationMemberRemoveButton({
    organization,
    member,
}: OrganizationMemberRemoveButtonProps) {
    const { t } = useTranslation();

    const removeMemberMutation = useOptimisticMutation(removeOrganizationMember, {
        successMessage: t("OrganizationMemberPage.OrganizationMemberRemoveButton.memberRemoved", {
            memberName: member.name,
        }),
    });

    // Back to the members list right away: the member is already gone from it, so there's nothing to wait for.
    const handleRemoveMember = (close: () => void) => {
        removeMemberMutation.mutate({ organizationId: organization.id, userId: member.userId });
        close();
        router.back();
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
            isPending={removeMemberMutation.isPending}
            errorMessage={removeMemberMutation.errorMessage}
            onOpen={removeMemberMutation.reset}
            onConfirm={handleRemoveMember}
        />
    );
}
