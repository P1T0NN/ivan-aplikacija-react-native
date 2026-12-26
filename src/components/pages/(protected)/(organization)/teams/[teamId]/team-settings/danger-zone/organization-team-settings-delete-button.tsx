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
import { deleteTeam } from "@/features/teams/mutations/deleteTeam";

// TYPES
import type { Team } from "@/features/teams/types/teamsTypes";

type OrganizationTeamSettingsDeleteButtonProps = {
    team: Team;
};

// "Delete team", after an "Are you sure?": gone for good, unlike a deleted organization. Only for the organization's owner:
// OrganizationTeamSettingsDangerZone decides whether it shows.
export function OrganizationTeamSettingsDeleteButton({ team }: OrganizationTeamSettingsDeleteButtonProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const deleteTeamMutation = useAppMutation(deleteTeam, {
        successMessage: t("OrganizationTeamSettingsPage.OrganizationTeamSettingsDeleteButton.teamDeleted", { teamName: team.name }),
        // Back over this page and the team's, to where the team was opened. Before the refetch, so neither page refetches
        // and fails with 404 on the way out.
        onSuccess: () => router.dismiss(2),
    });

    const handleDeleteTeam = (close: () => void) => {
        deleteTeamMutation.mutate({ organizationId, teamId: team.id }, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            label={t("OrganizationTeamSettingsPage.OrganizationTeamSettingsDeleteButton.deleteTeam")}
            title={t("OrganizationTeamSettingsPage.OrganizationTeamSettingsDeleteButton.deleteTeamTitle", { teamName: team.name })}
            description={t("OrganizationTeamSettingsPage.OrganizationTeamSettingsDeleteButton.deleteTeamDescription")}
            destructive
            mutation={deleteTeamMutation}
            onConfirm={handleDeleteTeam}
        />
    );
}
