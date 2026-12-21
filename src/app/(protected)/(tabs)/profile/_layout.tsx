// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// The Profile tab's own stack: the profile, Edit Profile pushed from its "Edit" button, and Delete
// account pushed from its Danger zone. NativeTabs has no headers
// or pushed screens of its own, so each tab that needs them gets a Stack.
export default function ProfileLayout() {
    const { t } = useTranslation();

    return (
        // "minimal": the back button is only the arrow, without the previous screen's name.
        <Stack screenOptions={{ headerBackButtonDisplayMode: "minimal" }}>
            {/* A native large title on iOS, which shrinks into the bar on scroll; the "Edit" button is declared by
            the screen (Stack.Toolbar). */}
            <Stack.Screen
                name="index"
                options={{ title: t("ProfileLayout.profile"), headerLargeTitleEnabled: true }}
            />
            <Stack.Screen name="edit-profile" options={{ title: t("ProfileLayout.editProfile") }} />
            <Stack.Screen name="delete-account" options={{ title: t("ProfileLayout.deleteAccount") }} />
        </Stack>
    );
}
