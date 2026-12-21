// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";

// MUTATIONS
import { removeProfilePhoto } from "@/features/profile/mutations/removeProfilePhoto";

type ProfileEditProfilePhotoProps = {
    // For the initials when there's no photo.
    name: string;
    // Their profile picture URL; null shows the initials.
    image: string | null;
};

// The photo row at the top of Edit Profile: the avatar on the left; on the right "Remove photo" when there is one,
// otherwise a line saying the initials show instead. Removing applies at once (not with Save), after a red "Are you
// sure?", because the app can't add a photo back yet. "Change photo" goes next to it once uploads exist.
export function ProfileEditProfilePhoto({ name, image }: ProfileEditProfilePhotoProps) {
    const { t } = useTranslation();

    const removeProfilePhotoMutation = useAppMutation(removeProfilePhoto, {
        successMessage: t("ProfileEditProfilePage.ProfileEditProfilePhoto.photoRemoved"),
    });

    const handleRemovePhoto = (close: () => void) => {
        removeProfilePhotoMutation.mutate(undefined, { onSuccess: close });
    };

    return (
        <View className="flex-row items-center gap-5">
            <OrganizationMemberAvatar name={name} image={image} size="large" />

            <View className="flex-1 items-start gap-2">
                <Text className="font-medium">
                    {t("ProfileEditProfilePage.ProfileEditProfilePhoto.title")}
                </Text>

                {image === null ? (
                    <Text variant="muted">
                        {t("ProfileEditProfilePage.ProfileEditProfilePhoto.noPhoto")}
                    </Text>
                ) : (
                    <ConfirmActionButton
                        label={t("ProfileEditProfilePage.ProfileEditProfilePhoto.removePhoto")}
                        title={t("ProfileEditProfilePage.ProfileEditProfilePhoto.removePhotoTitle")}
                        description={t(
                            "ProfileEditProfilePage.ProfileEditProfilePhoto.removePhotoDescription",
                        )}
                        destructive
                        triggerSize="sm"
                        isPending={removeProfilePhotoMutation.isPending}
                        errorMessage={removeProfilePhotoMutation.errorMessage}
                        onOpen={removeProfilePhotoMutation.reset}
                        onConfirm={handleRemovePhoto}
                    />
                )}
            </View>
        </View>
    );
}
