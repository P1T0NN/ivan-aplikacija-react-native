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

type OrganizationTeamLinksProps = {
    team: TeamDetails;
};

// The team's other pages, one card with a row for each:
// - "View all Team Members", with how many there are (the team already says). That page requests the members, so the team's
//   page never loads them.
// - "Team settings", where the team can be left or deleted. Only for someone in it or the organization's owner: anyone else
//   who sees the team (view_all_teams) could do nothing there.
export function OrganizationTeamLinks({ team }: OrganizationTeamLinksProps) {
    const { t } = useTranslation();

    const { id: organizationId, isOwner } = useCurrentOrganization();

    const canOpenTeamSettings = team.isMember || isOwner;

    const handleViewTeamMembers = () => {
        router.push({
            pathname: "/[organizationId]/teams/[teamId]/team-members",
            params: { organizationId, teamId: team.id },
        });
    };

    const handleOpenTeamSettings = () => {
        router.push({
            pathname: "/[organizationId]/teams/[teamId]/team-settings",
            params: { organizationId, teamId: team.id },
        });
    };

    return (
        <SectionCard>
            <ListRow
                label={t("OrganizationTeamPage.OrganizationTeamLinks.viewMembers")}
                icon={{ ios: "person.2", android: "group" }}
                value={String(team.memberCount)}
                accessory="chevron"
                onPress={handleViewTeamMembers}
            />

            {canOpenTeamSettings && (
                <ListRow
                    label={t("OrganizationTeamPage.OrganizationTeamLinks.settings")}
                    icon={{ ios: "gearshape", android: "settings" }}
                    hasSeparator
                    accessory="chevron"
                    onPress={handleOpenTeamSettings}
                />
            )}
        </SectionCard>
    );
}
