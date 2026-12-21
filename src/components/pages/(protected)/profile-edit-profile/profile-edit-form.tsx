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

// HOOKS
import { useFormChanges } from "@/hooks/useFormChanges";

// MUTATIONS
import { updateProfileName } from "@/features/profile/mutations/updateProfileName";

type ProfileEditFormProps = {
    // The name in the session now.
    name: string;
};

// The Edit Profile form: for now the name field, and Save, disabled until something changed. More fields join it
// here later. Saving goes back to Profile, which shows the new name (the session refreshes); member lists show it
// after their refetch.
export function ProfileEditForm({ name }: ProfileEditFormProps) {
    const { t } = useTranslation();

    const form = useFormChanges({ name });

    const updateProfileNameMutation = useAppMutation(updateProfileName, {
        successMessage: t("ProfileEditProfilePage.ProfileEditForm.nameSaved"),
        // Back to Profile before the refetch, so the change shows where the user came from.
        onSuccess: () => router.back(),
    });

    const handleNameChange = (nextName: string) => {
        form.setValue("name", nextName);
    };

    const handleSaveName = () => {
        // The keyboard's "Done" isn't blocked by the disabled Save: nothing changed, nothing to send.
        if (!form.isDirty) return;

        updateProfileNameMutation.mutate({ name: form.values.name });
    };

    return (
        <View className="gap-4">
            <FormInput
                label={t("ProfileEditProfilePage.ProfileEditForm.nameLabel")}
                error={updateProfileNameMutation.fieldErrors.name}
                value={form.values.name}
                onChangeText={handleNameChange}
                autoCapitalize="words"
                autoComplete="name"
                maxLength={100}
                returnKeyType="done"
                editable={!updateProfileNameMutation.isPending}
                onSubmitEditing={handleSaveName}
            />

            <Button
                size="lg"
                disabled={!form.isDirty || updateProfileNameMutation.isPending}
                onPress={handleSaveName}
            >
                {updateProfileNameMutation.isPending && <Spinner />}
                <Text>{t("ProfileEditProfilePage.ProfileEditForm.save")}</Text>
            </Button>
        </View>
    );
}
