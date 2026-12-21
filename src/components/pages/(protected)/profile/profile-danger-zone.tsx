// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { DangerZone } from "@/components/ui/custom-components/danger-zone/danger-zone";

// The last section of Profile: the red "Delete account" button in the Danger zone card. It opens the Delete account
// screen, which checks what's in the way, emails a code and deletes only once that code is entered, so no dialog is
// needed here.
export function ProfileDangerZone() {
    const { t } = useTranslation();

    const handleOpenDeleteAccount = () => {
        router.push("/profile/delete-account");
    };

    return (
        <DangerZone>
            <Button variant="destructive" onPress={handleOpenDeleteAccount}>
                <Text>{t("ProfilePage.ProfileDangerZone.deleteAccount")}</Text>
            </Button>
        </DangerZone>
    );
}
