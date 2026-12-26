// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// TYPES
import type { TeamDetails } from "@/features/teams/types/teamsTypes";

type OrganizationTeamLeaderboardCardProps = {
    team: TeamDetails;
};

// Opens the team's leaderboard. For everyone who sees the team: Rust shows the leaderboard to the same people. That page
// requests the ranking, so the team's page never loads it.
export function OrganizationTeamLeaderboardCard({ team }: OrganizationTeamLeaderboardCardProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const handleOpenTeamLeaderboard = () => {
        router.push({
            pathname: "/[organizationId]/teams/[teamId]/team-leaderboard",
            params: { organizationId, teamId: team.id },
        });
    };

    return (
        <SectionCard>
            <ListRow
                label={t("OrganizationTeamPage.OrganizationTeamLeaderboardCard.title")}
                description={t("OrganizationTeamPage.OrganizationTeamLeaderboardCard.description")}
                icon={{ ios: "trophy", android: "trophy" }}
                accessory="chevron"
                onPress={handleOpenTeamLeaderboard}
            />
        </SectionCard>
    );
}
