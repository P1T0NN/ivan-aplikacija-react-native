// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// HOOKS
import { useFormChanges } from "@/hooks/useFormChanges";

// MUTATIONS
import { updateProfileName } from "@/features/profile/mutations/updateProfileName";

type ProfileEditFormProps = {
    // The name in the session now.
    name: string;
    email: string;
};

// The Edit Profile form: the name field, the email (read-only: it's how the user signs in), and Save in the header
// only, disabled until something changed. Saving goes back to Profile, which shows the new name (the session refreshes); member lists show it
// after their refetch.
export function ProfileEditForm({ name, email }: ProfileEditFormProps) {
    const { t } = useTranslation();

    const form = useFormChanges({ name });

    const updateProfileNameMutation = useAppMutation(updateProfileName, {
        successMessage: t("ProfileEditProfilePage.ProfileEditForm.nameSaved"),
        // Back to Profile before the refetch, so the change shows where the user came from.
        onSuccess: () => router.back(),
    });

    const isSubmitDisabled = !form.isDirty || updateProfileNameMutation.isPending;

    const handleNameChange = (nextName: string) => {
        form.setValue("name", nextName);
    };

    const handleSaveName = () => {
        // The keyboard's "Done" isn't blocked by the disabled Save: nothing changed, nothing to send.
        if (!form.isDirty) return;

        updateProfileNameMutation.mutate({ name: form.values.name });
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="save" disabled={isSubmitDisabled} onPress={handleSaveName} />

            <FormInput
                label={t("ProfileEditProfilePage.ProfileEditForm.nameLabel")}
                error={updateProfileNameMutation.fieldErrors.name}
                value={form.values.name}
                onChangeText={handleNameChange}
                placeholder={t("ProfileEditProfilePage.ProfileEditForm.namePlaceholder")}
                autoCapitalize="words"
                autoComplete="name"
                maxLength={100}
                returnKeyType="done"
                editable={!updateProfileNameMutation.isPending}
                onSubmitEditing={handleSaveName}
            />

            <SectionCard footer={t("ProfileEditProfilePage.ProfileEditForm.emailFooter")}>
                <ListRow
                    label={t("ProfileEditProfilePage.ProfileEditForm.emailLabel")}
                    icon={{ ios: "envelope", android: "mail" }}
                    value={email}
                />
            </SectionCard>
        </View>
    );
}
