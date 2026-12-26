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
import { deleteOrganizationRole } from "@/features/organizations/mutations/deleteOrganizationRole";

// TYPES
import type { OrganizationRoleDetails } from "@/features/organizations/types/organizationsTypes";

type OrganizationRoleDeleteButtonProps = {
    role: OrganizationRoleDetails;
};

// "Delete role", for custom roles only (the screen decides: the owner and default roles can't be deleted), red,
// without a Danger zone card (a role is only a part of the organization). Rust refuses while members still have the role; the dialog says why, and the
// description warns about it up front.
export function OrganizationRoleDeleteButton({ role }: OrganizationRoleDeleteButtonProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const deleteOrganizationRoleMutation = useAppMutation(deleteOrganizationRole, {
        successMessage: t("OrganizationRolePage.OrganizationRoleDeleteButton.roleDeleted", {
            roleName: role.name,
        }),
        // Back to the roles list before the refetch, so this page doesn't refetch the deleted role and fail with 404.
        onSuccess: () => router.back(),
    });

    const handleDeleteRole = (close: () => void) => {
        deleteOrganizationRoleMutation.mutate({ organizationId, roleId: role.id }, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            label={t("OrganizationRolePage.OrganizationRoleDeleteButton.deleteRole")}
            title={t("OrganizationRolePage.OrganizationRoleDeleteButton.deleteRoleTitle", {
                roleName: role.name,
            })}
            description={t("OrganizationRolePage.OrganizationRoleDeleteButton.deleteRoleDescription")}
            destructive
            mutation={deleteOrganizationRoleMutation}
            onConfirm={handleDeleteRole}
        />
    );
}
