// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { DangerZone } from "@/components/ui/custom-components/danger-zone/danger-zone";
import { OrganizationTeamSettingsDeleteButton } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-settings/danger-zone/organization-team-settings-delete-button";
import { OrganizationTeamSettingsLeaveButton } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-settings/danger-zone/organization-team-settings-leave-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// TYPES
import type { TeamDetails } from "@/features/teams/types/teamsTypes";

type OrganizationTeamSettingsDangerZoneProps = {
    team: TeamDetails;
};

// Everything on a team's settings page, one card for both: "Leave team" for someone in it, and "Delete team" for the
// organization's owner. The lead can't leave (a team always has one), so they read what to do first instead of getting a
// button that Rust would refuse. Only for someone in the team or the owner (the screen decides).
export function OrganizationTeamSettingsDangerZone({ team }: OrganizationTeamSettingsDangerZoneProps) {
    const { t } = useTranslation();

    const { isOwner: canDeleteTeam } = useCurrentOrganization();

    // In the team, but may not leave: they're its lead.
    const isLead = team.isMember && !team.canLeaveTeam;
    const hasActions = team.canLeaveTeam || canDeleteTeam;

    const description = canDeleteTeam
        ? t("OrganizationTeamSettingsPage.OrganizationTeamSettingsDangerZone.deleteDescription")
        : t("OrganizationTeamSettingsPage.OrganizationTeamSettingsDangerZone.leaveDescription");

    return (
        <View className="gap-6">
            {isLead && (
                <Text variant="muted" className="px-1">
                    {t("OrganizationTeamSettingsPage.OrganizationTeamSettingsDangerZone.leadCannotLeave")}
                </Text>
            )}

            {hasActions && (
                <DangerZone description={description}>
                    {team.canLeaveTeam && <OrganizationTeamSettingsLeaveButton team={team} />}

                    {canDeleteTeam && <OrganizationTeamSettingsDeleteButton team={team} />}
                </DangerZone>
            )}
        </View>
    );
}
