// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";

// HOOKS
import { useFormChanges } from "@/hooks/useFormChanges";

// MUTATIONS
import { updateOrganization } from "@/features/organizations/mutations/updateOrganization";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type OrganizationEditFormProps = {
    organization: OrganizationDetails;
};

// The Edit Organization form: for now the name field, and Save, disabled until something changed. More fields join
// it here later. The slug (@acme-labs-x7k2) never changes, so links that use it keep working; the hint says so.
// Saving goes back to Settings; every organizations query refreshes, so the list, header and Settings show the new
// name.
export function OrganizationEditForm({ organization }: OrganizationEditFormProps) {
    const { t } = useTranslation();

    const form = useFormChanges({ name: organization.name });

    const updateOrganizationMutation = useAppMutation(updateOrganization, {
        successMessage: t("OrganizationSettingsEditOrganizationPage.OrganizationEditForm.nameSaved"),
        // Back to Settings before the refetch, so the change shows where the user came from.
        onSuccess: () => router.back(),
    });

    // Shared by the Save at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = !form.isDirty || updateOrganizationMutation.isPending;

    const handleNameChange = (name: string) => {
        form.setValue("name", name);
    };

    const handleSave = () => {
        // The keyboard's "Done" isn't blocked by the disabled Save: nothing changed, nothing to send.
        if (!form.isDirty) return;

        updateOrganizationMutation.mutate({ organizationId: organization.id, ...form.changes });
    };

    return (
        <View className="gap-4">
            <HeaderSubmitButton action="save" disabled={isSubmitDisabled} onPress={handleSave} />

            <View className="gap-1.5">
                <FormInput
                    label={t("OrganizationSettingsEditOrganizationPage.OrganizationEditForm.nameLabel")}
                    error={updateOrganizationMutation.fieldErrors.name}
                    value={form.values.name}
                    onChangeText={handleNameChange}
                    autoCapitalize="words"
                    // Rust's limit.
                    maxLength={57}
                    returnKeyType="done"
                    editable={!updateOrganizationMutation.isPending}
                    onSubmitEditing={handleSave}
                />

                <Text variant="muted" className="text-xs">
                    {t("OrganizationSettingsEditOrganizationPage.OrganizationEditForm.slugHint", {
                        slug: organization.slug,
                    })}
                </Text>
            </View>

            <Button
                size="lg"
                disabled={isSubmitDisabled}
                onPress={handleSave}
            >
                {updateOrganizationMutation.isPending && <Spinner />}
                <Text>{t("OrganizationSettingsEditOrganizationPage.OrganizationEditForm.save")}</Text>
            </Button>
        </View>
    );
}
