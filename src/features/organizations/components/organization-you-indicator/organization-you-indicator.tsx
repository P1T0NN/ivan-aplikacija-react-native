// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";

type OrganizationYouIndicatorProps = {
    // Purple instead of gray, where it has to stand out: on a gray card, or between other colors (a team's leaderboard).
    isHighlighted?: boolean;
};

// The small "You" tag next to the signed-in user's own name (their member card, their member page), so they find
// themselves at a glance.
export function OrganizationYouIndicator({ isHighlighted = false }: OrganizationYouIndicatorProps) {
    const { t } = useTranslation();

    return (
        <View className={cn("rounded-full bg-muted px-2 py-0.5", isHighlighted && "bg-primary")}>
            <Text className={cn("text-xs font-medium text-muted-foreground", isHighlighted && "text-primary-foreground")}>
                {t("OrganizationsFeature.OrganizationYouIndicator.you")}
            </Text>
        </View>
    );
}
