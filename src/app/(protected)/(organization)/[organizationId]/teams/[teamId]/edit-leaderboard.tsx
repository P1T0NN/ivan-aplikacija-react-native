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
import { OrganizationTeamEditLeaderboardForm } from "@/components/pages/(protected)/(organization)/teams/[teamId]/edit-leaderboard/organization-team-edit-leaderboard-form";

// QUERIES
import { fetchTeamLeaderboardQuery } from "@/features/leaderboards/queries/fetchTeamLeaderboardQuery";
import { leaderboardsQueryKeys } from "@/features/leaderboards/data/leaderboardsQueryKeysData";

// DATA
import { FIRST_LEADERBOARD_PAGE } from "@/features/leaderboards/data/leaderboardsOptionsData";

// Edit a team's leaderboard, pushed from "Edit" on its page (only for the team's lead and the owner). Saving goes back to
// it. Rust has no request for only the leaderboard: it comes with the ranking, which that page already loaded.
export default function OrganizationTeamEditLeaderboardPage() {
    const { t } = useTranslation();

    const { organizationId, teamId } = useLocalSearchParams<{
        organizationId: string;
        teamId: string;
    }>();

    const teamLeaderboardQuery = useQuery({
        queryKey: leaderboardsQueryKeys.teamLeaderboardPage(organizationId, teamId, FIRST_LEADERBOARD_PAGE),
        queryFn: () => fetchTeamLeaderboardQuery(organizationId, teamId, FIRST_LEADERBOARD_PAGE),
    });
    const result = teamLeaderboardQuery.data;

    const hasFailedToLoad = teamLeaderboardQuery.isError && result === undefined;

    const screenOptions = <Stack.Screen options={{ title: t("OrganizationTeamEditLeaderboardPage.title") }} />;

    // "Edit" is hidden from everyone else; this is for when the lead changed while the screen was open. Rust would
    // refuse the save (403).
    if (result !== undefined && !result.canEditLeaderboard) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission
                    noPermissionTitle={t("OrganizationTeamEditLeaderboardPage.noPermissionTitle")}
                    noPermissionDescription={t("OrganizationTeamEditLeaderboardPage.noPermissionDescription")}
                />
            </>
        );
    }

    return (
        <KeyboardFormLayout position="top">
            {screenOptions}

            {teamLeaderboardQuery.isPending && <Spinner size="large" className="pt-24" />}

            {hasFailedToLoad && <ErrorComponent query={teamLeaderboardQuery} className="pt-24" />}

            {result && <OrganizationTeamEditLeaderboardForm leaderboard={result.leaderboard} />}
        </KeyboardFormLayout>
    );
}
