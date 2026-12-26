// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { LeaderboardMiniPodium } from "@/features/leaderboards/components/leaderboard-podium/leaderboard-mini-podium";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { getOrganizationLeaderboardHref } from "@/features/leaderboards/utils/getOrganizationLeaderboardHref";

// Opens the organization's leaderboard, which ranks its teams. For every member, like the leaderboard itself. Gold with a
// small podium, so it's noticed, but lower than the card with the sales, which stays the main thing on Home.
// SYSTEM DESIGN: it doesn't show who is first. That page requests the ranking, so Home never waits for it.
export function OrganizationHomeLeaderboardCard() {
    const { t } = useTranslation();
    const theme = THEME[useColorScheme()];

    const { id: organizationId } = useCurrentOrganization();

    const handleOpenLeaderboard = () => {
        router.push(getOrganizationLeaderboardHref(organizationId));
    };

    return (
        <Pressable
            accessibilityRole="button"
            onPress={handleOpenLeaderboard}
            className="min-h-32 flex-row gap-4 overflow-hidden rounded-3xl border border-amber-400/50 bg-amber-400/10 px-6 active:opacity-80"
        >
            <View className="flex-1 justify-center gap-1 py-5">
                <View className="flex-row items-center gap-1.5">
                    <Text className="shrink text-lg font-bold">
                        {t("OrganizationPage.OrganizationHomeLeaderboardCard.title")}
                    </Text>

                    <SymbolView
                        name={{ ios: "chevron.right", android: "chevron_right" }}
                        size={14}
                        tintColor={theme.foreground}
                    />
                </View>

                <Text className="text-sm text-foreground/70">
                    {t("OrganizationPage.OrganizationHomeLeaderboardCard.description")}
                </Text>
            </View>

            <LeaderboardMiniPodium />
        </Pressable>
    );
}
