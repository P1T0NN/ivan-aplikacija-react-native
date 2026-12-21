// LIBRARIES
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { regenerateOrganizationJoinCode } from "@/features/organizations/mutations/regenerateOrganizationJoinCode";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

type MyOrganizationSettingsRegenerateJoinCodeButtonProps = {
    organizationId: string;
};

// "New code": replaces the join code after an "Are you sure?", for when the old one went somewhere it shouldn't.
// Not red: nothing is lost, people just need the new code. Rust answers with the new code, so it goes straight into
// the cache instead of a second request.
export function MyOrganizationSettingsRegenerateJoinCodeButton({
    organizationId,
}: MyOrganizationSettingsRegenerateJoinCodeButtonProps) {
    const { t } = useTranslation();

    const queryClient = useQueryClient();

    const regenerateJoinCodeMutation = useAppMutation(regenerateOrganizationJoinCode, {
        successMessage: t(
            "MyOrganizationSettingsPage.MyOrganizationSettingsRegenerateJoinCodeButton.newCodeCreated",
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
            label={t("MyOrganizationSettingsPage.MyOrganizationSettingsRegenerateJoinCodeButton.newCode")}
            title={t(
                "MyOrganizationSettingsPage.MyOrganizationSettingsRegenerateJoinCodeButton.newCodeTitle",
            )}
            description={t(
                "MyOrganizationSettingsPage.MyOrganizationSettingsRegenerateJoinCodeButton.newCodeDescription",
            )}
            isPending={regenerateJoinCodeMutation.isPending}
            errorMessage={regenerateJoinCodeMutation.errorMessage}
            onOpen={regenerateJoinCodeMutation.reset}
            onConfirm={handleRegenerateJoinCode}
        />
    );
}
