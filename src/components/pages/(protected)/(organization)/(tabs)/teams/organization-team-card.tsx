// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationJoinedBadge } from "@/features/organizations/components/organization-joined-badge/organization-joined-badge";
import { TeamAvatar } from "@/features/teams/components/team-avatar/team-avatar";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { getTeamHref } from "@/features/teams/utils/getTeamHref";

// TYPES
import type { Team } from "@/features/teams/types/teamsTypes";

type OrganizationTeamCardProps = {
    team: Team;
};

// One team: its initials on its own color, filling the card's left side from top to bottom, then its name (with "Joined"
// at the far right when the signed-in user is in it), description (if it has one), member count and lead. Tapping it
// opens the team's page.
export function OrganizationTeamCard({ team }: OrganizationTeamCardProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const handleOpenTeam = () => {
        // Pushed over the organization (see app/(protected)/_layout.tsx); its "<" comes back here.
        router.push(getTeamHref(organizationId, team.id));
    };

    return (
        <Pressable
            accessibilityRole="button"
            onPress={handleOpenTeam}
            className="mx-5 mb-3 flex-row overflow-hidden rounded-2xl border border-border bg-card active:opacity-70"
        >
            <TeamAvatar teamId={team.id} name={team.name} size="cardSide" />

            <View className="min-h-20 flex-1 justify-center gap-0.5 p-4">
                <View className="flex-row items-center justify-between gap-2">
                    <Text className="shrink text-base font-semibold" numberOfLines={1}>
                        {team.name}
                    </Text>

                    {team.isMember && <OrganizationJoinedBadge />}
                </View>

                {team.description !== null && (
                    <Text variant="muted" numberOfLines={2}>
                        {team.description}
                    </Text>
                )}

                <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                    {t("OrganizationTeamsPage.OrganizationTeamCard.membersAndLead", {
                        count: team.memberCount,
                        leadName: team.leadName,
                    })}
                </Text>
            </View>
        </Pressable>
    );
}
