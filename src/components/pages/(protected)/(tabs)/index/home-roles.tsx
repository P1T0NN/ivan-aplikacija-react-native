// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";
import Animated, { FadeIn } from "react-native-reanimated";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { HomeHeading } from "@/components/pages/(protected)/(tabs)/index/home-heading";
import { HomeRolesButton } from "@/components/pages/(protected)/(tabs)/index/home-roles-button";
import { HomeRolesNewRole } from "@/components/pages/(protected)/(tabs)/index/home-roles-new-role";
import { OrganizationSettingsYouPermissions } from "@/components/pages/(protected)/(organization)/(tabs)/settings/organization-settings-you-tab/organization-settings-you-permissions";

// HOOKS
import { CurrentOrganizationContext } from "@/features/organizations/hooks/useCurrentOrganization";

// DATA
import { EXAMPLE_ORGANIZATION, EXAMPLE_ROLES } from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

// TYPES
import type { ExampleRole } from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

const ROLE_ENTERING = FadeIn.duration(250);

// What roles are, by trying them: the buttons switch between a few, each with what it's for and the card from an
// organization's Settings with what it allows. "New role" shows how to create one instead.
export function HomeRoles() {
    const { t } = useTranslation();

    // Null: "New role".
    const [pickedRole, setPickedRole] = useState<ExampleRole | null>(EXAMPLE_ROLES[0]);

    const isNewRolePicked = pickedRole === null;

    const handlePickNewRole = () => {
        setPickedRole(null);
    };

    return (
        <View className="gap-6">
            <HomeHeading title={t("HomePage.HomeRoles.title")} description={t("HomePage.HomeRoles.description")} />

            <View className="gap-5 px-5">
                <View className="flex-row flex-wrap gap-2">
                    {EXAMPLE_ROLES.map((role) => {
                        const handlePickRole = () => {
                            setPickedRole(role);
                        };

                        return (
                            <HomeRolesButton
                                key={role.id}
                                label={role.name}
                                isPicked={role.id === pickedRole?.id}
                                onPress={handlePickRole}
                            />
                        );
                    })}

                    <HomeRolesButton
                        label={t("HomePage.HomeRoles.newRole")}
                        isPicked={isNewRolePicked}
                        onPress={handlePickNewRole}
                    />
                </View>

                {isNewRolePicked ? (
                    <Animated.View key="new-role" entering={ROLE_ENTERING}>
                        <HomeRolesNewRole />
                    </Animated.View>
                ) : (
                    <Animated.View key={pickedRole.id} entering={ROLE_ENTERING}>
                        <View className="gap-5">
                            <Text>{t(pickedRole.description)}</Text>

                            {/* The card reads the user's role from the open organization. */}
                            <CurrentOrganizationContext
                                value={{
                                    ...EXAMPLE_ORGANIZATION,
                                    isOwner: pickedRole.isOwner,
                                    permissions: pickedRole.permissions,
                                }}
                            >
                                <OrganizationSettingsYouPermissions />
                            </CurrentOrganizationContext>
                        </View>
                    </Animated.View>
                )}

                <Text variant="muted">{t("HomePage.HomeRoles.whereToFind")}</Text>
            </View>
        </View>
    );
}
