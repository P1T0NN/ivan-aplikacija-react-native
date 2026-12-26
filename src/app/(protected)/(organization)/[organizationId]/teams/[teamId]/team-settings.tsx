// REACT NATIVE IMPORTS
import { ScrollView } from "react-native";

// EXPO IMPORTS
import { Stack, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationTeamSettingsDangerZone } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-settings/danger-zone/organization-team-settings-danger-zone";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchTeamQuery } from "@/features/teams/queries/fetchTeamQuery";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// Leave or delete a team, pushed from "Team settings" on the team's page, so those rare actions aren't on the page people
// open every day. The team is already cached from that page, so it shows at once.
export default function OrganizationTeamSettingsPage() {
    const { t } = useTranslation();

    const { teamId } = useLocalSearchParams<{ teamId: string }>();
    const { id: organizationId, isOwner } = useCurrentOrganization();

    const teamQuery = useQuery({
        queryKey: teamsQueryKeys.team(organizationId, teamId),
        queryFn: () => fetchTeamQuery(organizationId, teamId),
    });
    const team = teamQuery.data;

    const hasFailedToLoad = teamQuery.isError && team === undefined;

    const screenOptions = (
        <Stack.Screen options={{ title: t("OrganizationTeamSettingsPage.title") }} />
    );

    // The row is hidden from everyone else; this is for when that changed while the screen was open.
    if (team !== undefined && !team.isMember && !isOwner) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission
                    noPermissionTitle={t("OrganizationTeamSettingsPage.noPermissionTitle")}
                    noPermissionDescription={t("OrganizationTeamSettingsPage.noPermissionDescription")}
                />
            </>
        );
    }

    return (
        <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            className="flex-1 bg-background"
            contentContainerClassName="p-6 pb-10"
        >
            {screenOptions}

            {teamQuery.isPending && <Spinner size="large" className="pt-24" />}

            {hasFailedToLoad && <ErrorComponent query={teamQuery} className="pt-24" />}

            {team && <OrganizationTeamSettingsDangerZone team={team} />}
        </ScrollView>
    );
}
