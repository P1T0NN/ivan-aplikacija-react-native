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
import { MyOrganizationCardRestoreButton } from "@/components/pages/(protected)/(tabs)/my-organizations/index/organization-card/my-organization-card-restore-button";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { MyOrganization } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationCardIsArchivedProps = {
    organization: MyOrganization;
    // Whole days left before Rust deletes it for good (0 on the last day).
    daysUntilDeletion: number;
};

// The bottom row of an archived organization's card: a red countdown to when it's deleted for good, and Restore.
export function MyOrganizationCardIsArchived({
    organization,
    daysUntilDeletion,
}: MyOrganizationCardIsArchivedProps) {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const deletionLabel =
        daysUntilDeletion === 0
            ? t("MyOrganizationsPage.MyOrganizationCardIsArchived.deletesToday")
            : t("MyOrganizationsPage.MyOrganizationCardIsArchived.deletesInDays", {
                  count: daysUntilDeletion,
              });

    return (
        <View className="flex-row items-center justify-between gap-3">
            <Badge variant="destructive">
                <SymbolView
                    name={{ ios: "clock.fill", android: "schedule" }}
                    size={12}
                    tintColor={theme.destructiveForeground}
                />
                {/* Not the badge's own white: dark mode's red is light, so it needs dark text. */}
                <Text className="text-destructive-foreground">{deletionLabel}</Text>
            </Badge>

            <MyOrganizationCardRestoreButton organization={organization} />
        </View>
    );
}
