// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { LogoutButton } from "@/features/auth/components/logout-button/logout-button";

// The sign-out button under its own small title, like the Language section above it.
export function ProfileSignOut() {
    const { t } = useTranslation();

    return (
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("ProfilePage.ProfileSignOut.title")}
            </Text>

            <LogoutButton />
        </View>
    );
}
