// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { TeamAvatar } from "@/features/teams/components/team-avatar/team-avatar";

// TYPES
import type { Team } from "@/features/teams/types/teamsTypes";

type OrganizationTeamHeroProps = {
    team: Team;
};

// Top of a team's page: its avatar with the name in large letters next to it, and the description (if it has one)
// across the full width under them. No card around it, so it reads as the page's title.
export function OrganizationTeamHero({ team }: OrganizationTeamHeroProps) {
    return (
        <View className="gap-4">
            <View className="flex-row items-center gap-4">
                <TeamAvatar teamId={team.id} name={team.name} size="large" />

                <Text
                    accessibilityRole="header"
                    className="flex-1 text-3xl font-extrabold tracking-tight"
                    numberOfLines={2}
                >
                    {team.name}
                </Text>
            </View>

            {team.description !== null && (
                <Text className="text-base leading-6 text-muted-foreground">{team.description}</Text>
            )}
        </View>
    );
}
