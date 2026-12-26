// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { ProfileEditForm } from "@/components/pages/(protected)/(tabs)/profile/edit-profile/profile-edit-form";
import { ProfileEditProfilePhoto } from "@/components/pages/(protected)/(tabs)/profile/edit-profile/profile-edit-profile-photo";

// Edit Profile, pushed from the card on the Profile tab: the photo (remove it; adding one comes later), the name, and
// the email (read-only).
// Saving the name goes back to Profile, which already shows it (Better Auth refreshes the session).
export default function ProfileEditProfilePage() {
    const { data: session } = authClient.useSession();

    const user = session?.user;

    if (!user) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <Spinner size="large" />
            </View>
        );
    }

    // Better Auth leaves `image` out or null when the account has no photo.
    const userImage = user.image ?? null;

    return (
        <KeyboardFormLayout position="top">
            <ProfileEditProfilePhoto name={user.name} image={userImage} />
            <ProfileEditForm name={user.name} email={user.email} />
        </KeyboardFormLayout>
    );
}
