// REACT NATIVE IMPORTS
import { View } from "react-native";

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

// DATA
import { ORGANIZATION_PERMISSION_OPTIONS } from "@/features/organizations/data/organizationPermissionsData";

// HOOKS
import { useFormChanges } from "@/hooks/useFormChanges";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { updateOrganizationRole } from "@/features/organizations/mutations/updateOrganizationRole";

// TYPES
import type {
    OrganizationPermission,
    OrganizationRoleDetails,
} from "@/features/organizations/types/organizationsTypes";

type OrganizationRoleFormProps = {
    // Never the owner role: the screen shows OrganizationRoleOwnerNotice for it.
    role: OrganizationRoleDetails;
};

// The form's fields: the name, and one checked-or-not field per permission. A form field holds only plain values
// (FormValue), not a list, so each permission is its own field and useFormChanges sees exactly which ones changed.
type OrganizationRoleFormValues = { name: string } & Record<OrganizationPermission, boolean>;

// The role as the form's fields: its name, and whether it has each permission.
function getOrganizationRoleFormValues(role: OrganizationRoleDetails): OrganizationRoleFormValues {
    // SAFETY: the loop below sets every permission, so the object is complete before it's returned.
    const formValues = { name: role.name } as OrganizationRoleFormValues;

    for (const permissionOption of ORGANIZATION_PERMISSION_OPTIONS) {
        formValues[permissionOption.permission] = role.permissions.includes(permissionOption.permission);
    }

    return formValues;
}

// Rename the role and check or uncheck its permissions, then Save (disabled until something changed). The default role
// (the one new members get) says so under the name. On success the role's page, the roles list, the "Change role"
// picker and the members (their role's name) refresh.
export function OrganizationRoleForm({ role }: OrganizationRoleFormProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const form = useFormChanges(getOrganizationRoleFormValues(role));

    const updateOrganizationRoleMutation = useAppMutation(updateOrganizationRole, {
        successMessage: t("OrganizationRolePage.OrganizationRoleForm.roleSaved"),
    });

    const selectedPermissions = ORGANIZATION_PERMISSION_OPTIONS.map(
        (permissionOption) => permissionOption.permission,
    ).filter((permission) => form.values[permission]);

    const hasPermissionChanges = ORGANIZATION_PERMISSION_OPTIONS.some(
        (permissionOption) => permissionOption.permission in form.changes,
    );

    // Shared by the Save at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = !form.isDirty || updateOrganizationRoleMutation.isPending;

    const handleNameChange = (name: string) => {
        form.setValue("name", name);
    };

    const handleTogglePermission = (permission: OrganizationPermission) => {
        form.setValue(permission, !form.values[permission]);
    };

    const handleSaveRole = () => {
        // The keyboard's "Done" isn't blocked by the disabled Save: nothing changed, nothing to send.
        if (!form.isDirty) return;

        // Only what changed. Rust replaces the whole permission list, so any changed box sends all the checked ones.
        const permissions = hasPermissionChanges ? selectedPermissions : undefined;

        updateOrganizationRoleMutation.mutate(
            { organizationId, roleId: role.id, name: form.changes.name, permissions },
            {
                // The trimmed name Rust saved, so " Editors " typed with spaces doesn't count as a change afterwards.
                onSuccess: (_data, savedChanges) =>
                    form.reset({ ...form.values, name: savedChanges.name ?? form.values.name }),
            },
        );
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="save" disabled={isSubmitDisabled} onPress={handleSaveRole} />

            <View className="gap-1.5">
                <FormInput
                    label={t("OrganizationRolePage.OrganizationRoleForm.nameLabel")}
                    error={updateOrganizationRoleMutation.fieldErrors.name}
                    className="h-11"
                    value={form.values.name}
                    onChangeText={handleNameChange}
                    autoCapitalize="words"
                    // Rust's limit.
                    maxLength={50}
                    returnKeyType="done"
                    editable={!updateOrganizationRoleMutation.isPending}
                    onSubmitEditing={handleSaveRole}
                />

                {role.isDefault && (
                    <Text variant="muted" className="text-xs">
                        {t("OrganizationRolePage.OrganizationRoleForm.defaultRoleHint")}
                    </Text>
                )}
            </View>

            <OrganizationPermissionChecklist
                selectedPermissions={selectedPermissions}
                onTogglePermission={handleTogglePermission}
                disabled={updateOrganizationRoleMutation.isPending}
            />

            <View className="gap-4">
                <Button
                    disabled={isSubmitDisabled}
                    onPress={handleSaveRole}
                >
                    {updateOrganizationRoleMutation.isPending && <Spinner />}
                    <Text>{t("OrganizationRolePage.OrganizationRoleForm.save")}</Text>
                </Button>

                {/* Why it failed (name taken, role deleted meanwhile), under the button. */}
                <ErrorMessage
                    message={updateOrganizationRoleMutation.errorMessage}
                    className="text-center"
                />
            </View>
        </View>
    );
}
