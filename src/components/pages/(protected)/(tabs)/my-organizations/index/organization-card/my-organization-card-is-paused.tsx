// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { MyOrganizationCardLeaveButton } from "@/components/pages/(protected)/(tabs)/my-organizations/index/organization-card/my-organization-card-leave-button";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { MyOrganization } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationCardIsPausedProps = {
    organization: MyOrganization;
};

// The bottom of a locked organization's card, for everyone but its owner: it's unavailable for now, whom to ask, and
// Leave. Never says that it's about money: that's between the owner and us.
export function MyOrganizationCardIsPaused({ organization }: MyOrganizationCardIsPausedProps) {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const descriptionMessage =
        organization.ownerName === null
            ? t("MyOrganizationsPage.MyOrganizationCardIsPaused.descriptionWithoutName")
            : t("MyOrganizationsPage.MyOrganizationCardIsPaused.description", {
                  ownerName: organization.ownerName,
              });

    return (
        <View className="gap-3">
            <Badge variant="outline" className="self-start">
                <SymbolView
                    name={{ ios: "pause.fill", android: "pause" }}
                    size={12}
                    tintColor={theme.foreground}
                />
                <Text>{t("MyOrganizationsPage.MyOrganizationCardIsPaused.temporarilyUnavailable")}</Text>
            </Badge>

            <Text variant="muted">{descriptionMessage}</Text>

            <View className="flex-row justify-end">
                <MyOrganizationCardLeaveButton organization={organization} />
            </View>
        </View>
    );
}
