// REACT NATIVE IMPORTS
import { Modal, View } from "react-native";

// COMPONENTS
import { Confetti } from "@/components/ui/custom-components/confetti/confetti";
import { useHomeExample } from "@/components/pages/(protected)/(tabs)/index/home-example-provider";
import { LeaderboardAwardCard } from "@/features/leaderboards/components/leaderboard-award-message/leaderboard-award-card";

// CONFIG
import { LEADERBOARD_PRIZE_PLACE } from "@/features/leaderboards/config";

// DATA
import { EXAMPLE_LEADERBOARD, EXAMPLE_ORGANIZATION } from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

// UTILS
import { getLeaderboardPrize } from "@/features/leaderboards/utils/getLeaderboardPrize";

// TYPES
import type { LeaderboardAward } from "@/features/leaderboards/types/leaderboardsTypes";

type HomeAwardProps = {
    onClose: () => void;
};

// The prize the user wins in the example, shown exactly like LeaderboardAwardMessage shows a real one.
export function HomeAward({ onClose }: HomeAwardProps) {
    const { you } = useHomeExample();

    const award: LeaderboardAward = {
        id: "example-award",
        organizationName: EXAMPLE_ORGANIZATION.name,
        leaderboardName: EXAMPLE_LEADERBOARD.name,
        month: EXAMPLE_LEADERBOARD.month,
        teamName: null,
        place: LEADERBOARD_PRIZE_PLACE,
        prize: getLeaderboardPrize(EXAMPLE_LEADERBOARD.rewards),
        metric: EXAMPLE_LEADERBOARD.metric,
        score: you.score,
        currency: EXAMPLE_ORGANIZATION.currency,
    };

    return (
        <Modal
            transparent
            statusBarTranslucent
            navigationBarTranslucent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View className="flex-1 items-center justify-center bg-black/70 px-6">
                <LeaderboardAwardCard award={award} hasMoreAwards={false} onClose={onClose} />

                <Confetti />
            </View>
        </Modal>
    );
}
