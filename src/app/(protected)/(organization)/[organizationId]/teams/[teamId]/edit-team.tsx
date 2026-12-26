// EXPO IMPORTS
import { Stack, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationTeamEditForm } from "@/components/pages/(protected)/(organization)/teams/[teamId]/edit-team/organization-team-edit-form";

// QUERIES
import { fetchTeamQuery } from "@/features/teams/queries/fetchTeamQuery";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// Edit a team's name and description, pushed from "Edit" on the team's page (only for its lead and the owner). Saving
// goes back to the team, which shows the change. The team is already cached from that page, so the form shows at once.
export default function OrganizationTeamEditTeamPage() {
    const { t } = useTranslation();

    const { organizationId, teamId } = useLocalSearchParams<{
        organizationId: string;
        teamId: string;
    }>();

    const teamQuery = useQuery({
        queryKey: teamsQueryKeys.team(organizationId, teamId),
        queryFn: () => fetchTeamQuery(organizationId, teamId),
    });
    const team = teamQuery.data;

    const hasFailedToLoad = teamQuery.isError && team === undefined;

    const screenOptions = (
        <Stack.Screen options={{ title: t("OrganizationTeamEditTeamPage.title") }} />
    );

    // "Edit" is hidden from everyone else; this is for when the lead changed while the screen was open. Rust would
    // refuse the save (403).
    if (team !== undefined && !team.canManageTeam) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission
                    noPermissionTitle={t("OrganizationTeamEditTeamPage.noPermissionTitle")}
                    noPermissionDescription={t("OrganizationTeamEditTeamPage.noPermissionDescription")}
                />
            </>
        );
    }

    return (
        <KeyboardFormLayout position="top">
            {screenOptions}

            {teamQuery.isPending && <Spinner size="large" className="pt-24" />}

            {hasFailedToLoad && <ErrorComponent query={teamQuery} className="pt-24" />}

            {team && <OrganizationTeamEditForm team={team} />}
        </KeyboardFormLayout>
    );
}
