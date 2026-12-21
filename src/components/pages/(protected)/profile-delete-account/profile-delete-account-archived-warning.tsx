// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { OwnedOrganization } from "@/features/organizations/types/organizationsTypes";

type ProfileDeleteAccountArchivedWarningProps = {
    // The user's archived organizations. Never empty: the screen leaves this out when there are none.
    archivedOrganizations: OwnedOrganization[];
};

// Above the code button when the user owns organizations they deleted (archived): Rust deletes those for good with
// the account, so they could no longer be restored. Names them, so that's not a surprise.
export function ProfileDeleteAccountArchivedWarning({
    archivedOrganizations,
}: ProfileDeleteAccountArchivedWarningProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="gap-3 rounded-2xl border border-destructive/40 bg-destructive/5 p-4">
            <View className="flex-row items-start gap-3">
                <SymbolView
                    name={{ ios: "trash", android: "delete" }}
                    size={18}
                    tintColor={theme.destructive}
                />
                <View className="flex-1 gap-1">
                    <Text className="font-medium">
                        {t("ProfileDeleteAccountPage.ProfileDeleteAccountArchivedWarning.title")}
                    </Text>
                    <Text variant="muted">
                        {t("ProfileDeleteAccountPage.ProfileDeleteAccountArchivedWarning.description")}
                    </Text>
                </View>
            </View>

            <View className="gap-1 pl-[30px]">
                {archivedOrganizations.map((archivedOrganization) => (
                    <Text key={archivedOrganization.id} className="font-medium" numberOfLines={1}>
                        {archivedOrganization.name}
                    </Text>
                ))}
            </View>
        </View>
    );
}
