// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";
import { OrganizationPermissionChecklist } from "@/features/organizations/components/organization-permission-checklist/organization-permission-checklist";

// MUTATIONS
import { createOrganizationRole } from "@/features/organizations/mutations/createOrganizationRole";

// TYPES
import type { OrganizationPermission } from "@/features/organizations/types/organizationsTypes";

// The role's name, its permissions (none checked at first), "Create role" and why it failed. On success it goes back
// to the roles list, where the new role shows once the list has refreshed.
export function OrganizationRolesCreateRoleForm() {
    const { t } = useTranslation();

    const { organizationId } = useLocalSearchParams<{ organizationId: string }>();

    const [name, setName] = useState("");
    const [permissions, setPermissions] = useState<OrganizationPermission[]>([]);

    const createOrganizationRoleMutation = useAppMutation(createOrganizationRole, {
        successMessage: t("OrganizationRolesCreateRolePage.OrganizationRolesCreateRoleForm.roleCreated"),
        // Before the refetch, so the list refreshes once, already on screen.
        onSuccess: () => router.back(),
    });

    const handleTogglePermission = (permission: OrganizationPermission) => {
        setPermissions((previousPermissions) =>
            previousPermissions.includes(permission)
                ? previousPermissions.filter((previousPermission) => previousPermission !== permission)
                : [...previousPermissions, permission],
        );
    };

    // Shared by the button at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = createOrganizationRoleMutation.isPending;

    const handleCreateRole = () => {
        createOrganizationRoleMutation.mutate({ organizationId, name, permissions });
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="create" disabled={isSubmitDisabled} onPress={handleCreateRole} />

            <FormInput
                label={t("OrganizationRolesCreateRolePage.OrganizationRolesCreateRoleForm.nameLabel")}
                error={createOrganizationRoleMutation.fieldErrors.name}
                value={name}
                onChangeText={setName}
                placeholder={t("OrganizationRolesCreateRolePage.OrganizationRolesCreateRoleForm.namePlaceholder")}
                autoCapitalize="words"
                // Rust's limit.
                maxLength={50}
                autoFocus
                returnKeyType="done"
                editable={!createOrganizationRoleMutation.isPending}
            />

            <OrganizationPermissionChecklist
                selectedPermissions={permissions}
                onTogglePermission={handleTogglePermission}
                disabled={createOrganizationRoleMutation.isPending}
            />

            <View className="gap-4">
                <Button
                    size="lg"
                    disabled={isSubmitDisabled}
                    onPress={handleCreateRole}
                >
                    {createOrganizationRoleMutation.isPending && <Spinner />}
                    <Text>
                        {t("OrganizationRolesCreateRolePage.OrganizationRolesCreateRoleForm.createRole")}
                    </Text>
                </Button>

                {/* Why it failed (name taken, role changed), under the button. */}
                <ErrorMessage
                    message={createOrganizationRoleMutation.errorMessage}
                    className="text-center"
                />
            </View>
        </View>
    );
}
