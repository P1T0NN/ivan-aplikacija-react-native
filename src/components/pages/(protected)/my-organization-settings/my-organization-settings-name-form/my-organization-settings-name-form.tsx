// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { MyOrganizationSettingsSaveButton } from "@/components/pages/(protected)/my-organization-settings/my-organization-settings-name-form/my-organization-settings-save-button";

// HOOKS
import { useFormChanges } from "@/hooks/useFormChanges";

// MUTATIONS
import { updateOrganization } from "@/features/organizations/mutations/updateOrganization";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationSettingsNameFormProps = {
    organization: OrganizationDetails;
};

// Rename the organization (needs edit_organization; the screen decides whether it shows). Save stays disabled until
// the name changed. The slug (@acme-labs-x7k2) never changes, so links that use it keep working; the hint says so.
// On success every organizations query refreshes: the list, this organization's header and hero show the new name.
export function MyOrganizationSettingsNameForm({ organization }: MyOrganizationSettingsNameFormProps) {
    const { t } = useTranslation();

    const form = useFormChanges({ name: organization.name });

    const updateOrganizationMutation = useAppMutation(updateOrganization, {
        successMessage: t("MyOrganizationSettingsPage.MyOrganizationSettingsNameForm.nameSaved"),
    });

    const handleNameChange = (name: string) => {
        form.setValue("name", name);
    };

    const handleSaveName = () => {
        // The keyboard's "Done" isn't blocked by the disabled Save: nothing changed, nothing to send.
        if (!form.isDirty) return;

        updateOrganizationMutation.mutate({ organizationId: organization.id, ...form.changes }, {
            // The trimmed name Rust saved, so " Acme " typed with spaces doesn't count as a change afterwards.
            onSuccess: (_data, savedChanges) => form.reset({ name: savedChanges.name ?? form.values.name }),
        });
    };

    return (
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("MyOrganizationSettingsPage.MyOrganizationSettingsNameForm.title")}
            </Text>

            <View className="gap-4 rounded-2xl border border-border bg-card p-4">
                <View className="gap-1.5">
                    <FormInput
                        label={t("MyOrganizationSettingsPage.MyOrganizationSettingsNameForm.nameLabel")}
                        error={updateOrganizationMutation.fieldErrors.name}
                        className="h-11"
                        value={form.values.name}
                        onChangeText={handleNameChange}
                        autoCapitalize="words"
                        maxLength={57}
                        returnKeyType="done"
                        editable={!updateOrganizationMutation.isPending}
                        onSubmitEditing={handleSaveName}
                    />

                    <Text variant="muted" className="text-xs">
                        {t("MyOrganizationSettingsPage.MyOrganizationSettingsNameForm.slugHint", {
                            slug: organization.slug,
                        })}
                    </Text>
                </View>

                <MyOrganizationSettingsSaveButton
                    isDirty={form.isDirty}
                    isPending={updateOrganizationMutation.isPending}
                    onPress={handleSaveName}
                />
            </View>
        </View>
    );
}
