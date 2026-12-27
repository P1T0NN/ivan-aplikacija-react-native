// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// CONFIG
import { LEADERBOARD_PODIUM_PLACES } from "@/features/leaderboards/config";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { HomeAward } from "@/components/pages/(protected)/(tabs)/index/home-award";
import { useHomeExample } from "@/components/pages/(protected)/(tabs)/index/home-example-provider";
import { HomeHeading } from "@/components/pages/(protected)/(tabs)/index/home-heading";
import { HomePlayOnScroll } from "@/components/pages/(protected)/(tabs)/index/home-play-on-scroll";
import { LeaderboardContenderCard } from "@/features/leaderboards/components/leaderboard-contender/leaderboard-contender-card";
import { LeaderboardPrize } from "@/features/leaderboards/components/leaderboard-list/leaderboard-prize";
import { LeaderboardYourPlaces } from "@/features/leaderboards/components/leaderboard-list/leaderboard-your-places";
import { LeaderboardPodium } from "@/features/leaderboards/components/leaderboard-podium/leaderboard-podium";

// DATA
import { EXAMPLE_LEADERBOARD, EXAMPLE_LOADED_AT, EXAMPLE_SALE_AMOUNTS } from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

// The example team's leaderboard on the app's Home, with the user in it. Every sale brings them closer to whoever is ahead; in
// first place they can skip to the end of the month and win the prize.
export function HomeClimb() {
    const { t } = useTranslation();

    const { contenders, you, recordSale } = useHomeExample();

    const [isAwardOpen, setIsAwardOpen] = useState(false);

    const podiumContenders = contenders.slice(0, LEADERBOARD_PODIUM_PLACES);
    const otherContenders = contenders.slice(LEADERBOARD_PODIUM_PLACES);

    // The next one to pass, who is just ahead of the user or level with them. Nobody once the user leads alone.
    const nextContender = contenders.findLast((contender) => !contender.isYours && contender.score >= you.score);
    const nextFirstName = nextContender?.name.split(" ")[0];
    const isFirst = nextContender === undefined;

    const titleLabel = isFirst
        ? t("HomePage.HomeClimb.firstTitle")
        : t("HomePage.HomeClimb.chaseTitle", { name: nextFirstName });

    // A new key builds the podium again, so it rises in its new order.
    const podiumKey = podiumContenders.map((contender) => contender.id).join();

    const handleRecordSale = () => {
        recordSale(EXAMPLE_SALE_AMOUNTS[1]);
    };

    const handleEndMonth = () => {
        setIsAwardOpen(true);
    };

    const handleCloseAward = () => {
        setIsAwardOpen(false);
    };

    return (
        <View className="gap-6">
            <HomeHeading title={titleLabel} description={t("HomePage.HomeClimb.description")} />

            <View>
                <View className="gap-3 px-5 pb-3">
                    <LeaderboardYourPlaces
                        contenders={[you]}
                        metric={EXAMPLE_LEADERBOARD.metric}
                        contenderCount={contenders.length}
                        isLoading={false}
                    />

                    <HomePlayOnScroll>
                        <LeaderboardPrize leaderboard={EXAMPLE_LEADERBOARD} contenderType="member" />
                    </HomePlayOnScroll>
                </View>

                <HomePlayOnScroll>
                    <LeaderboardPodium
                        key={podiumKey}
                        leaderboard={EXAMPLE_LEADERBOARD}
                        contenders={podiumContenders}
                        contenderCount={contenders.length}
                        contenderType="member"
                        loadedAt={EXAMPLE_LOADED_AT}
                    />
                </HomePlayOnScroll>

                {otherContenders.map((contender, index) => (
                    <LeaderboardContenderCard
                        key={contender.id}
                        contender={contender}
                        metric={EXAMPLE_LEADERBOARD.metric}
                        index={index}
                    />
                ))}

                <View className="px-5 pt-2">
                    {isFirst ? (
                        <Button size="lg" onPress={handleEndMonth}>
                            <Text>{t("HomePage.HomeClimb.endMonth")}</Text>
                        </Button>
                    ) : (
                        <Button size="lg" onPress={handleRecordSale}>
                            <Text>{t("HomePage.HomeClimb.recordAnother")}</Text>
                        </Button>
                    )}
                </View>
            </View>

            {isAwardOpen && <HomeAward onClose={handleCloseAward} />}
        </View>
    );
}
