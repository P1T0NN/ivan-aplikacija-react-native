// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";

// TYPES
import type { LeaderboardContender } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardContenderYoursBadgeProps = {
    contender: LeaderboardContender;
};

// The purple tag above the user's own name ("You"), or above a team they're in ("Your team"). Nothing for the others.
export function LeaderboardContenderYoursBadge({ contender }: LeaderboardContenderYoursBadgeProps) {
    const { t } = useTranslation();

    if (!contender.isYours) return null;
    if (contender.type === "member") return <OrganizationYouIndicator isHighlighted />;

    return (
        <View className="rounded-full bg-primary px-2 py-0.5">
            <Text className="text-xs font-medium text-primary-foreground">
                {t("LeaderboardsFeature.LeaderboardContenderYoursBadge.yourTeam")}
            </Text>
        </View>
    );
}
