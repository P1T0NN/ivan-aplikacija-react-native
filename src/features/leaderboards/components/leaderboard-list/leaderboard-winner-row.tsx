// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";

// HOOKS
import { useFormatLeaderboardScore } from "@/features/leaderboards/hooks/useFormatLeaderboardScore";

// TYPES
import type { LeaderboardWinner } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardWinnerRowProps = {
    winner: LeaderboardWinner;
};

// One winner of a finished month: avatar, name (with "You" above it for the user), what they won it with, and the prize
// under it, or nothing there when that month had no prize. On the organization's leaderboard it's the team's name, with
// the photo and name of its lead then, who got the prize.
export function LeaderboardWinnerRow({ winner }: LeaderboardWinnerRowProps) {
    const { t } = useTranslation();

    // By what the leaderboard ranked by when it was won, which may have changed since.
    const formatScore = useFormatLeaderboardScore(winner.metric);

    return (
        <View className="flex-row items-center gap-3">
            <OrganizationMemberAvatar name={winner.name} image={winner.image} />

            <View className="flex-1 items-start gap-0.5">
                {winner.isYou && <OrganizationYouIndicator isHighlighted />}

                <Text className="text-base font-bold" numberOfLines={1}>
                    {winner.teamName ?? winner.name}
                </Text>

                {winner.teamName !== null && (
                    <Text variant="muted" numberOfLines={1}>
                        {t("LeaderboardsFeature.LeaderboardWinnerRow.ledBy", { leadName: winner.name })}
                    </Text>
                )}

                {winner.prize !== null && (
                    <Text className="text-sm">
                        {t("LeaderboardsFeature.LeaderboardWinnerRow.wonPrize", { prize: winner.prize })}
                    </Text>
                )}
            </View>

            <Text className="text-base font-bold tabular-nums">{formatScore(winner.score)}</Text>
        </View>
    );
}
