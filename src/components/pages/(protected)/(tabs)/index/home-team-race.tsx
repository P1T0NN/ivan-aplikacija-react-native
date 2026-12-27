// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { useHomeExample } from "@/components/pages/(protected)/(tabs)/index/home-example-provider";
import { HomeHeading } from "@/components/pages/(protected)/(tabs)/index/home-heading";
import { HomePlayOnScroll } from "@/components/pages/(protected)/(tabs)/index/home-play-on-scroll";
import { LeaderboardPodium } from "@/features/leaderboards/components/leaderboard-podium/leaderboard-podium";

// DATA
import { EXAMPLE_LOADED_AT, EXAMPLE_TEAMS_LEADERBOARD } from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

// The example organization's teams against each other, by money: the user's sales push their team up too.
export function HomeTeamRace() {
    const { t } = useTranslation();

    const { teams } = useHomeExample();

    // Like in HomeClimb: it rises again when the order changes.
    const podiumKey = teams.map((team) => team.id).join();

    return (
        <View className="gap-6">
            <HomeHeading title={t("HomePage.HomeTeamRace.title")} description={t("HomePage.HomeTeamRace.description")} />

            <HomePlayOnScroll>
                <LeaderboardPodium
                    key={podiumKey}
                    leaderboard={EXAMPLE_TEAMS_LEADERBOARD}
                    contenders={teams}
                    contenderCount={teams.length}
                    contenderType="team"
                    loadedAt={EXAMPLE_LOADED_AT}
                />
            </HomePlayOnScroll>
        </View>
    );
}
