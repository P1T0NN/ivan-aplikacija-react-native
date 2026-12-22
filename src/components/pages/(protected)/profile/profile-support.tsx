// EXPO IMPORTS
import * as Application from "expo-application";
import * as WebBrowser from "expo-web-browser";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// CONFIG
import { COMPANY_DATA } from "@/config";

// Help and legal pages (on the company's website, in an in-app browser), and which app version is installed: what
// support asks for first. In Expo Go it's Expo Go's own version.
export function ProfileSupport() {
    const { t } = useTranslation();

    const versionLabel = `${Application.nativeApplicationVersion} (${Application.nativeBuildVersion})`;

    const handleOpenHelp = () => {
        WebBrowser.openBrowserAsync(COMPANY_DATA.HELP_URL);
    };

    const handleOpenPrivacyPolicy = () => {
        WebBrowser.openBrowserAsync(COMPANY_DATA.PRIVACY_POLICY_URL);
    };

    const handleOpenTermsOfService = () => {
        WebBrowser.openBrowserAsync(COMPANY_DATA.TERMS_OF_SERVICE_URL);
    };

    return (
        <SectionCard title={t("ProfilePage.ProfileSupport.title")}>
            <ListRow
                label={t("ProfilePage.ProfileSupport.helpContact")}
                icon={{ ios: "questionmark.circle", android: "help" }}
                accessory="external"
                onPress={handleOpenHelp}
            />
            <ListRow
                hasSeparator
                label={t("ProfilePage.ProfileSupport.privacyPolicy")}
                icon={{ ios: "hand.raised", android: "privacy_tip" }}
                accessory="external"
                onPress={handleOpenPrivacyPolicy}
            />
            <ListRow
                hasSeparator
                label={t("ProfilePage.ProfileSupport.termsOfService")}
                icon={{ ios: "doc.text", android: "description" }}
                accessory="external"
                onPress={handleOpenTermsOfService}
            />
            <ListRow
                hasSeparator
                label={t("ProfilePage.ProfileSupport.version")}
                icon={{ ios: "info.circle", android: "info" }}
                value={versionLabel}
            />
        </SectionCard>
    );
}
