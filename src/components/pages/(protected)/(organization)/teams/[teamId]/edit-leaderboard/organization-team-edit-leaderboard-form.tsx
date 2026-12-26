// EXPO IMPORTS
import { router, useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { LeaderboardForm } from "@/features/leaderboards/components/leaderboard-form/leaderboard-form";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { updateLeaderboard } from "@/features/leaderboards/mutations/updateLeaderboard";

// TYPES
import type { ComponentProps } from "react";
import type { Leaderboard } from "@/features/leaderboards/types/leaderboardsTypes";

type OrganizationTeamEditLeaderboardFormProps = {
    leaderboard: Leaderboard;
};

// LeaderboardForm for a team's leaderboard. Saving goes back to the leaderboard, which shows the change.
export function OrganizationTeamEditLeaderboardForm({ leaderboard }: OrganizationTeamEditLeaderboardFormProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();
    const { teamId } = useLocalSearchParams<{ teamId: string }>();

    const updateLeaderboardMutation = useAppMutation(updateLeaderboard, {
        successMessage: t("OrganizationTeamEditLeaderboardPage.OrganizationTeamEditLeaderboardForm.leaderboardSaved"),
        // Back to the leaderboard before the refetch, so the change shows where the user came from.
        onSuccess: () => router.back(),
    });

    const handleSave: ComponentProps<typeof LeaderboardForm>["onSave"] = (changes) => {
        updateLeaderboardMutation.mutate({ organizationId, teamId, ...changes });
    };

    return (
        <LeaderboardForm
            leaderboard={leaderboard}
            contenderType="member"
            isSaving={updateLeaderboardMutation.isPending}
            fieldErrors={updateLeaderboardMutation.fieldErrors}
            errorMessage={updateLeaderboardMutation.errorMessage}
            onSave={handleSave}
        />
    );
}
