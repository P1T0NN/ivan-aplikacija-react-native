// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { HomeHeading } from "@/components/pages/(protected)/(tabs)/index/home-heading";

// The end of the app's Home: the two ways into a real organization.
export function HomeStart() {
    const { t } = useTranslation();

    // withAnchor: these screens are in the Organizations tab, so "<" goes back to its list.
    const handleCreateOrganization = () => {
        router.push("/my-organizations/create-organization", { withAnchor: true });
    };

    const handleJoinOrganization = () => {
        router.push("/my-organizations/join-organization", { withAnchor: true });
    };

    return (
        <View className="gap-6">
            <HomeHeading title={t("HomePage.HomeStart.title")} />

            <View className="px-5">
                <SectionCard>
                    <ListRow
                        label={t("HomePage.HomeStart.createOrganization")}
                        description={t("HomePage.HomeStart.createDescription")}
                        icon={{ ios: "plus", android: "add" }}
                        accessory="chevron"
                        onPress={handleCreateOrganization}
                    />
                    <ListRow
                        label={t("HomePage.HomeStart.joinWithCode")}
                        description={t("HomePage.HomeStart.joinDescription")}
                        icon={{ ios: "key", android: "key" }}
                        accessory="chevron"
                        hasSeparator
                        onPress={handleJoinOrganization}
                    />
                </SectionCard>
            </View>
        </View>
    );
}
