// REACT NATIVE IMPORTS
import { Platform, ScrollView, View } from "react-native";

// EXPO IMPORTS
import { Stack, router } from "expo-router";
import EditIcon from "@expo/material-symbols/edit.xml";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ProfileDangerZone } from "@/components/pages/(protected)/profile/profile-danger-zone";
import { ProfileHeader } from "@/components/pages/(protected)/profile/profile-header";
import { ProfileLanguage } from "@/components/pages/(protected)/profile/profile-language";
import { ProfileSignOut } from "@/components/pages/(protected)/profile/profile-sign-out";

// The Profile tab: who is signed in (photo, name, email, read-only), the app's language, sign out, and
// a Danger zone to delete the account. "Edit" in the
// header opens Edit Profile (name, photo). Everything goes through Better Auth and the phone, so it asks Rust for
// nothing.
export default function ProfilePage() {
    const { t } = useTranslation();

    // iOS shows the word "Edit", its convention for this button; Android's header only renders images, so a pencil.
    const editIcon = Platform.OS === "android" ? EditIcon : undefined;

    const handleEditProfile = () => {
        router.push("/profile/edit-profile");
    };

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1 bg-background">
            <Stack.Toolbar placement="right">
                <Stack.Toolbar.Button
                    icon={editIcon}
                    accessibilityLabel={t("ProfilePage.editProfile")}
                    onPress={handleEditProfile}
                >
                    {t("ProfilePage.edit")}
                </Stack.Toolbar.Button>
            </Stack.Toolbar>

            <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerClassName="gap-8 pb-10 pt-4">
                <ProfileHeader />

                <View className="gap-8 px-5">
                    <ProfileLanguage />
                    <ProfileSignOut />
                    <ProfileDangerZone />
                </View>
            </ScrollView>
        </View>
    );
}
