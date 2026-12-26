// LIBRARIES
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { regenerateOrganizationJoinCode } from "@/features/organizations/mutations/regenerateOrganizationJoinCode";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// "New code": replaces the join code after an "Are you sure?", for when the old one went somewhere it shouldn't.
// Not red: nothing is lost, people just need the new code. Rust answers with the new code, so it goes straight into
// the cache instead of a second request.
export function OrganizationSettingsRegenerateJoinCodeButton() {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const queryClient = useQueryClient();

    const regenerateJoinCodeMutation = useAppMutation(regenerateOrganizationJoinCode, {
        successMessage: t(
            "OrganizationSettingsPage.OrganizationSettingsRegenerateJoinCodeButton.newCodeCreated",
        ),
        // Rust answered with the new code: it goes on screen without another request.
        onSuccess: (newJoinCode) => {
            queryClient.setQueryData(organizationsQueryKeys.organizationJoinCode(organizationId), newJoinCode);
        },
    });

    const handleRegenerateJoinCode = (close: () => void) => {
        regenerateJoinCodeMutation.mutate(organizationId, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            label={t("OrganizationSettingsPage.OrganizationSettingsRegenerateJoinCodeButton.newCode")}
            title={t(
                "OrganizationSettingsPage.OrganizationSettingsRegenerateJoinCodeButton.newCodeTitle",
            )}
            description={t(
                "OrganizationSettingsPage.OrganizationSettingsRegenerateJoinCodeButton.newCodeDescription",
            )}
            mutation={regenerateJoinCodeMutation}
            onConfirm={handleRegenerateJoinCode}
        />
    );
}
