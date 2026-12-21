// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ChoiceList } from "@/components/ui/custom-components/choice-list/choice-list";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// QUERIES
import { fetchOrganizationRolesQuery } from "@/features/organizations/queries/fetchOrganizationRolesQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

type OrganizationMemberRolePickerProps = {
    organizationId: string;
    // Checked in the list.
    currentRoleId: string;
    // The change is being saved: the list waits.
    isPending: boolean;
    // Why the last change failed (the caller's mutation.errorMessage).
    errorMessage: string | null;
    onSelectRole: (roleId: string) => void;
};

// Content of the "Change role" sheet: every role of the organization except the owner role (only an ownership
// transfer gives that), with the member's current role checked. Loads the roles when the sheet opens.
export function OrganizationMemberRolePicker({
    organizationId,
    currentRoleId,
    isPending,
    errorMessage,
    onSelectRole,
}: OrganizationMemberRolePickerProps) {
    const { t } = useTranslation();

    const rolesQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationRoles(organizationId),
        queryFn: () => fetchOrganizationRolesQuery(organizationId),
    });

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
                value={currentRoleId}
                onChange={onSelectRole}
                disabled={isPending}
            />

            {isPending && <Spinner />}

            <ErrorMessage message={errorMessage} className="text-center" />
        </View>
    );
}
