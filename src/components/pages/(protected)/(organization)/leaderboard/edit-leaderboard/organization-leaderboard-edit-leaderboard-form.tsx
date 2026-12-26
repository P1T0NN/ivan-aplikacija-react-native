// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { LeaderboardForm } from "@/features/leaderboards/components/leaderboard-form/leaderboard-form";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { updateOrganizationLeaderboard } from "@/features/leaderboards/mutations/updateOrganizationLeaderboard";

// TYPES
import type { ComponentProps } from "react";
import type { Leaderboard } from "@/features/leaderboards/types/leaderboardsTypes";

type OrganizationLeaderboardEditLeaderboardFormProps = {
    leaderboard: Leaderboard;
};

// LeaderboardForm for the organization's leaderboard. Saving goes back to the leaderboard, which shows the change.
export function OrganizationLeaderboardEditLeaderboardForm({
    leaderboard,
}: OrganizationLeaderboardEditLeaderboardFormProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const updateLeaderboardMutation = useAppMutation(updateOrganizationLeaderboard, {
        successMessage: t(
            "OrganizationLeaderboardEditLeaderboardPage.OrganizationLeaderboardEditLeaderboardForm.leaderboardSaved",
        ),
        // Back to the leaderboard before the refetch, so the change shows where the user came from.
        onSuccess: () => router.back(),
    });

    const handleSave: ComponentProps<typeof LeaderboardForm>["onSave"] = (changes) => {
        updateLeaderboardMutation.mutate({ organizationId, ...changes });
    };

    return (
        <LeaderboardForm
            leaderboard={leaderboard}
            contenderType="team"
            isSaving={updateLeaderboardMutation.isPending}
            fieldErrors={updateLeaderboardMutation.fieldErrors}
            errorMessage={updateLeaderboardMutation.errorMessage}
            onSave={handleSave}
        />
    );
}
