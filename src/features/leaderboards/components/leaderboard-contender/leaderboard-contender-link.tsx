// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { cn } from "@/utils/cn";
import { getTeamHref } from "@/features/teams/utils/getTeamHref";

// TYPES
import type { ReactNode } from "react";
import type { LeaderboardContender } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardContenderLinkProps = {
    contender: LeaderboardContender;
    // Read by a screen reader instead of the texts inside.
    accessibilityLabel?: string;
    className?: string;
    children: ReactNode;
};

// Around a member or team on a leaderboard: tapping a team opens its page, if the user may see that team (Rust's
// canOpen). Otherwise, and around a member, it's a plain View: everybody sees every team here, but Rust answers 404 when
// someone opens a team they may not see.
export function LeaderboardContenderLink({
    contender,
    accessibilityLabel,
    className,
    children,
}: LeaderboardContenderLinkProps) {
    const { id: organizationId } = useCurrentOrganization();

    const canOpenTeam = contender.type === "team" && contender.canOpen;

    const handleOpenTeam = () => {
        router.push(getTeamHref(organizationId, contender.id));
    };

    if (!canOpenTeam) {
        return (
            <View
                accessible={accessibilityLabel !== undefined}
                accessibilityLabel={accessibilityLabel}
                className={className}
            >
                {children}
            </View>
        );
    }

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            onPress={handleOpenTeam}
            className={cn("active:opacity-70", className)}
        >
            {children}
        </Pressable>
    );
}
