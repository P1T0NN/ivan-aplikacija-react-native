// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

// TYPES
import type { OwnedOrganization } from "@/features/organizations/types/organizationsTypes";

type ProfileDeleteAccountOwnedOrganizationsProps = {
    // Only active ones (archived ones are deleted with the account). Never empty: the screen shows the form
    // instead when there are none.
    ownedOrganizations: OwnedOrganization[];
};

// Shown instead of the form while the user owns active organizations: which ones, and that each must be handed to
// another member (ownership transfer) or deleted first. A button opens the Organizations tab, where they can act on
// them.
export function ProfileDeleteAccountOwnedOrganizations({
    ownedOrganizations,
}: ProfileDeleteAccountOwnedOrganizationsProps) {
    const { t } = useTranslation();

    const handleGoToOrganizations = () => {
        router.navigate("/my-organizations");
    };

    return (
        <View className="gap-4">
            <View className="gap-1.5">
                <Text className="font-semibold">
                    {t("ProfileDeleteAccountPage.ProfileDeleteAccountOwnedOrganizations.title")}
                </Text>
                <Text variant="muted">
                    {t("ProfileDeleteAccountPage.ProfileDeleteAccountOwnedOrganizations.description")}
                </Text>
            </View>

            <View className="rounded-2xl border border-border bg-card px-4">
                {ownedOrganizations.map((ownedOrganization, index) => (
                    <View key={ownedOrganization.id}>
                        {index > 0 && <Separator />}

                        <Text className="py-3.5 font-medium" numberOfLines={1}>
                            {ownedOrganization.name}
                        </Text>
                    </View>
                ))}
            </View>

            <Button variant="outline" onPress={handleGoToOrganizations}>
                <Text>
                    {t("ProfileDeleteAccountPage.ProfileDeleteAccountOwnedOrganizations.goToOrganizations")}
                </Text>
            </Button>
        </View>
    );
}
