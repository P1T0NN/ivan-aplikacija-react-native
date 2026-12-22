// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// The Profile tab's own stack: the profile, and the screens its rows push. NativeTabs has no headers or pushed screens
// of its own, so each tab that needs them gets a Stack.
export default function ProfileLayout() {
    const { t } = useTranslation();

    return (
        // "minimal": the back button is only the arrow, without the previous screen's name.
        <Stack screenOptions={{ headerBackButtonDisplayMode: "minimal" }}>
            <Stack.Screen name="index" options={{ title: t("ProfileLayout.profile") }} />
            <Stack.Screen name="edit-profile" options={{ title: t("ProfileLayout.editProfile") }} />
            <Stack.Screen name="sign-in-methods" options={{ title: t("ProfileLayout.signInMethods") }} />
            <Stack.Screen name="devices" options={{ title: t("ProfileLayout.devices") }} />
            <Stack.Screen name="delete-account" options={{ title: t("ProfileLayout.deleteAccount") }} />
        </Stack>
    );
}
