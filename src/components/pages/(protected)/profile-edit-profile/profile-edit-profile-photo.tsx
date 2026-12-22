// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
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

// The avatar at the top of Edit Profile, with "Remove photo" under it when there is one. Removing applies at once (not with Save), after a red "Are you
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
        <View className="items-center gap-3">
            <OrganizationMemberAvatar name={name} image={image} size="large" />

            {image !== null && (
                <ConfirmActionButton
                    label={t("ProfileEditProfilePage.ProfileEditProfilePhoto.removePhoto")}
                    title={t("ProfileEditProfilePage.ProfileEditProfilePhoto.removePhotoTitle")}
                    description={t(
                        "ProfileEditProfilePage.ProfileEditProfilePhoto.removePhotoDescription",
                    )}
                    destructive
                    triggerVariant="outline"
                    triggerSize="sm"
                    isPending={removeProfilePhotoMutation.isPending}
                    errorMessage={removeProfilePhotoMutation.errorMessage}
                    onOpen={removeProfilePhotoMutation.reset}
                    onConfirm={handleRemovePhoto}
                />
            )}
        </View>
    );
}
