// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { getTeamHref } from "@/features/teams/utils/getTeamHref";

// TYPES
import type { LedTeam } from "@/features/teams/types/teamsTypes";

type ProfileDeleteAccountLedTeamRowProps = {
    ledTeam: LedTeam;
};

// One team the user leads, with its organization under it (two organizations can each have a "Marketing"). Opens the team.
export function ProfileDeleteAccountLedTeamRow({ ledTeam }: ProfileDeleteAccountLedTeamRowProps) {
    const theme = THEME[useColorScheme()];

    const handleOpenTeam = () => {
        router.push(getTeamHref(ledTeam.organizationId, ledTeam.id));
    };

    return (
        <Pressable
            accessibilityRole="button"
            onPress={handleOpenTeam}
            className="flex-row items-center gap-3 px-4 py-3 active:bg-muted"
        >
            <View className="flex-1 gap-0.5">
                <Text className="font-medium" numberOfLines={1}>
                    {ledTeam.name}
                </Text>
                <Text variant="muted" numberOfLines={1}>
                    {ledTeam.organizationName}
                </Text>
            </View>

            <SymbolView
                name={{ ios: "chevron.right", android: "chevron_right" }}
                size={14}
                tintColor={theme.mutedForeground}
            />
        </Pressable>
    );
}
