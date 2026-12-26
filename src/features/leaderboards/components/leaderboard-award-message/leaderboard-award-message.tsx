// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { Modal, View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Confetti } from "@/components/ui/custom-components/confetti/confetti";
import { LeaderboardAwardCard } from "@/features/leaderboards/components/leaderboard-award-message/leaderboard-award-card";

// QUERIES
import { fetchMyUnseenAwardsQuery } from "@/features/leaderboards/queries/fetchMyUnseenAwardsQuery";
import { leaderboardsQueryKeys } from "@/features/leaderboards/data/leaderboardsQueryKeysData";

// MUTATIONS
import { markMyAwardsSeen } from "@/features/leaderboards/mutations/markMyAwardsSeen";

// The "you won" message over the whole app, for prizes the user hasn't seen yet: confetti and one card per prize, one
// after another. Once in the (protected) layout, so it shows whichever screen is open. It checks when the app opens and
// each time the user comes back to it. Nothing while there are no prizes.
export function LeaderboardAwardMessage() {
    // The prizes the user already closed, so each one goes away at once, without waiting for the server.
    const [closedAwardIds, setClosedAwardIds] = useState<string[]>([]);

    const myUnseenAwardsQuery = useQuery({
        queryKey: leaderboardsQueryKeys.myUnseenAwards(),
        queryFn: fetchMyUnseenAwardsQuery,
    });

    // The closed message is the feedback, so no toast.
    const markMyAwardsSeenMutation = useAppMutation(markMyAwardsSeen, { successMessage: null });

    const awards = myUnseenAwardsQuery.data ?? [];
    const openAwards = awards.filter((award) => !closedAwardIds.includes(award.id));
    const shownAward = openAwards[0];
    const hasMoreAwards = openAwards.length > 1;

    // SYSTEM DESIGN: no ErrorComponent when the prizes fail to load. The user didn't ask for anything, and they stay
    // unseen on the server, so the message comes the next time the app checks.
    if (shownAward === undefined) return null;

    // SYSTEM DESIGN: closes before the server answered, unlike the app's other actions, so nobody gets stuck behind the
    // message without internet. All are marked together after the last one: if the app is closed before that, or it
    // fails, they're shown again later instead of being lost.
    const handleClose = () => {
        setClosedAwardIds([...closedAwardIds, shownAward.id]);

        if (!hasMoreAwards) markMyAwardsSeenMutation.mutate(awards.map((award) => award.id));
    };

    return (
        // onRequestClose: Android's back button. navigationBarTranslucent needs statusBarTranslucent; both let the dark
        // background cover the whole screen on Android.
        <Modal
            transparent
            statusBarTranslucent
            navigationBarTranslucent
            animationType="fade"
            onRequestClose={handleClose}
        >
            <View className="flex-1 items-center justify-center bg-black/70 px-6">
                {/* The keys play the animations again for the next prize. */}
                <LeaderboardAwardCard
                    key={shownAward.id}
                    award={shownAward}
                    hasMoreAwards={hasMoreAwards}
                    onClose={handleClose}
                />

                <Confetti key={`confetti-${shownAward.id}`} />
            </View>
        </Modal>
    );
}
