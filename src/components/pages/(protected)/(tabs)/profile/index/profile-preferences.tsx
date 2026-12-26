// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { ProfileAppearance } from "@/components/pages/(protected)/(tabs)/profile/index/profile-appearance";
import { ProfileLanguage } from "@/components/pages/(protected)/(tabs)/profile/index/profile-language";

// How the app looks and reads on this phone.
export function ProfilePreferences() {
    const { t } = useTranslation();

    return (
        <SectionCard title={t("ProfilePage.ProfilePreferences.title")}>
            <ProfileAppearance />
            <ProfileLanguage />
        </SectionCard>
    );
}
