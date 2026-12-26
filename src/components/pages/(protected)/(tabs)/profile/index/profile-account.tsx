// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// How the user signs in, and where they're signed in. Their name and photo open from the card above.
export function ProfileAccount() {
    const { t } = useTranslation();

    const handleOpenSignInMethods = () => {
        router.push("/profile/sign-in-methods");
    };

    const handleOpenDevices = () => {
        router.push("/profile/devices");
    };

    return (
        <SectionCard title={t("ProfilePage.ProfileAccount.title")}>
            <ListRow
                label={t("ProfilePage.ProfileAccount.signInMethods")}
                icon={{ ios: "key", android: "key" }}
                accessory="chevron"
                onPress={handleOpenSignInMethods}
            />
            <ListRow
                hasSeparator
                label={t("ProfilePage.ProfileAccount.devices")}
                icon={{ ios: "iphone", android: "devices" }}
                accessory="chevron"
                onPress={handleOpenDevices}
            />
        </SectionCard>
    );
}
