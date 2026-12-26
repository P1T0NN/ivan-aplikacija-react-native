// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ChoiceList } from "@/components/ui/custom-components/choice-list/choice-list";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchAllOrganizationRolesQuery } from "@/features/organizations/queries/fetchAllOrganizationRolesQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// MUTATIONS
import { updateOrganizationMemberRole } from "@/features/organizations/mutations/updateOrganizationMemberRole";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberRolePickerProps = {
    // Their current role is checked in the list.
    member: OrganizationMember;
    // Closes the sheet.
    onClose: () => void;
};

// Content of the "Change role" sheet: every role of the organization except the owner role (only an ownership
// transfer gives that), with the member's current role checked. Loads the roles when the sheet opens. Picking one
// disables the list and shows a spinner until Rust saved it, then the sheet closes; if Rust refuses, it says why here.
export function OrganizationMemberRolePicker({ member, onClose }: OrganizationMemberRolePickerProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const updateRoleMutation = useAppMutation(updateOrganizationMemberRole, {
        successMessage: t("OrganizationMemberPage.OrganizationMemberRolePicker.roleChanged"),
    });

    const rolesQuery = useQuery({
        queryKey: organizationsQueryKeys.allOrganizationRoles(organizationId),
        queryFn: () => fetchAllOrganizationRolesQuery(organizationId),
    });

    const handleSelectRole = (roleId: string) => {
        updateRoleMutation.mutate(
            { organizationId, userId: member.userId, roleId },
            { onSuccess: onClose },
        );
    };

    if (rolesQuery.isPending) {
        return (
            <View className="items-center py-10">
                <Spinner />
            </View>
        );
    }

    if (rolesQuery.isError) return <ErrorComponent query={rolesQuery} />;

    // The default role (the one new members get) says so, so it's easy to pick for "back to normal".
    const roleChoiceOptions = rolesQuery.data
        .filter((role) => !role.isOwner)
        .map((role) => ({
            value: role.id,
            label: role.isDefault
                ? t("OrganizationMemberPage.OrganizationMemberRolePicker.defaultRole", {
                      roleName: role.name,
                  })
                : role.name,
        }));

    return (
        <View className="gap-3">
            <ChoiceList
                title={t("OrganizationMemberPage.OrganizationMemberRolePicker.title")}
                options={roleChoiceOptions}
                value={member.roleId}
                onChange={handleSelectRole}
                disabled={updateRoleMutation.isPending}
            />

            {updateRoleMutation.isPending && <Spinner />}

            <ErrorMessage message={updateRoleMutation.errorMessage} className="text-center" />
        </View>
    );
}
