// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { leaveTeam } from "@/features/teams/mutations/leaveTeam";

// TYPES
import type { Team } from "@/features/teams/types/teamsTypes";

type OrganizationTeamSettingsLeaveButtonProps = {
    team: Team;
};

// "Leave team", after an "Are you sure?". Not for the lead: OrganizationTeamSettingsDangerZone decides whether it shows.
export function OrganizationTeamSettingsLeaveButton({ team }: OrganizationTeamSettingsLeaveButtonProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const leaveTeamMutation = useAppMutation(leaveTeam, {
        successMessage: t("OrganizationTeamSettingsPage.OrganizationTeamSettingsLeaveButton.leftTeam", { teamName: team.name }),
        // Back over this page and the team's, to where the team was opened: most people can't see it anymore. Before the
        // refetch, so neither page refetches and fails with 404 on the way out.
        onSuccess: () => router.dismiss(2),
    });

    const handleLeaveTeam = (close: () => void) => {
        leaveTeamMutation.mutate({ organizationId, teamId: team.id }, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            label={t("OrganizationTeamSettingsPage.OrganizationTeamSettingsLeaveButton.leaveTeam")}
            title={t("OrganizationTeamSettingsPage.OrganizationTeamSettingsLeaveButton.leaveTeamTitle", { teamName: team.name })}
            description={t("OrganizationTeamSettingsPage.OrganizationTeamSettingsLeaveButton.leaveTeamDescription")}
            destructive
            mutation={leaveTeamMutation}
            onConfirm={handleLeaveTeam}
        />
    );
}
