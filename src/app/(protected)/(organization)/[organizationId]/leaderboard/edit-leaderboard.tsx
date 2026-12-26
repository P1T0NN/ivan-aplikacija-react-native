// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationLeaderboardEditLeaderboardForm } from "@/components/pages/(protected)/(organization)/leaderboard/edit-leaderboard/organization-leaderboard-edit-leaderboard-form";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchOrganizationLeaderboardQuery } from "@/features/leaderboards/queries/fetchOrganizationLeaderboardQuery";
import { leaderboardsQueryKeys } from "@/features/leaderboards/data/leaderboardsQueryKeysData";

// DATA
import { FIRST_LEADERBOARD_PAGE } from "@/features/leaderboards/data/leaderboardsOptionsData";

// Edit the organization's leaderboard, pushed from "Edit" on its page (only for the owner). Saving goes back to it. Rust has no request for only the leaderboard: it comes with the ranking, which that page already loaded.
export default function OrganizationLeaderboardEditLeaderboardPage() {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const organizationLeaderboardQuery = useQuery({
        queryKey: leaderboardsQueryKeys.organizationLeaderboardPage(organizationId, FIRST_LEADERBOARD_PAGE),
        queryFn: () => fetchOrganizationLeaderboardQuery(organizationId, FIRST_LEADERBOARD_PAGE),
    });
    const result = organizationLeaderboardQuery.data;

    const hasFailedToLoad = organizationLeaderboardQuery.isError && result === undefined;

    const screenOptions = <Stack.Screen options={{ title: t("OrganizationLeaderboardEditLeaderboardPage.title") }} />;

    // "Edit" is hidden from everyone else; this is for when the owner changed while the screen was open. Rust would
    // refuse the save (403).
    if (result !== undefined && !result.canEditLeaderboard) {
        return (
            <>
                {screenOptions}
                <OrganizationErrorOrNoPermission
                    noPermissionTitle={t("OrganizationLeaderboardEditLeaderboardPage.noPermissionTitle")}
                    noPermissionDescription={t("OrganizationLeaderboardEditLeaderboardPage.noPermissionDescription")}
                />
            </>
        );
    }

    return (
        <KeyboardFormLayout position="top">
            {screenOptions}

            {organizationLeaderboardQuery.isPending && <Spinner size="large" className="pt-24" />}

            {hasFailedToLoad && <ErrorComponent query={organizationLeaderboardQuery} className="pt-24" />}

            {result && <OrganizationLeaderboardEditLeaderboardForm leaderboard={result.leaderboard} />}
        </KeyboardFormLayout>
    );
}
