// COMPONENTS
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { TeamAvatar } from "@/features/teams/components/team-avatar/team-avatar";

// TYPES
import type { LeaderboardContender } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardContenderAvatarProps = {
    contender: LeaderboardContender;
    // 44pt or 64pt.
    size?: "default" | "large";
};

// A member's round photo, or a team's square in its own color.
export function LeaderboardContenderAvatar({ contender, size = "default" }: LeaderboardContenderAvatarProps) {
    if (contender.type === "team") return <TeamAvatar teamId={contender.id} name={contender.name} size={size} />;

    // The member avatar calls 64pt "medium".
    const memberAvatarSize = size === "large" ? "medium" : "default";

    return <OrganizationMemberAvatar name={contender.name} image={contender.image} size={memberAvatarSize} />;
}
