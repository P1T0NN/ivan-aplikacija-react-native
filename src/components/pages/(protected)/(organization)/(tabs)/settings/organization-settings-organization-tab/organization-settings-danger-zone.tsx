// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";
import { DangerZone } from "@/components/ui/custom-components/danger-zone/danger-zone";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { archiveOrganization } from "@/features/organizations/mutations/archiveOrganization";

// The last section of Settings, owner only (the screen decides whether it shows): "Delete organization" in the
// Danger zone card, like Profile's. It asks first. It's archived, not gone: the owner can restore it from the
// Organizations list for 30 days.
export function OrganizationSettingsDangerZone() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    const archiveOrganizationMutation = useAppMutation(archiveOrganization, {
        successMessage: t(
            "OrganizationSettingsPage.OrganizationSettingsDangerZone.organizationDeleted",
            { organizationName: organization.name },
        ),
        // Back to the Organizations list, where it now shows dimmed with its countdown and a Restore button. Before
        // the refetch, so the organization's screens don't refetch and fail with 404 on the way out.
        onSuccess: () => router.dismissTo("/my-organizations"),
    });

    const handleArchiveOrganization = (close: () => void) => {
        archiveOrganizationMutation.mutate(organization.id, { onSuccess: close });
    };

    return (
        <DangerZone description={t("OrganizationSettingsPage.OrganizationSettingsDangerZone.description")}>
            <ConfirmActionButton
                label={t("OrganizationSettingsPage.OrganizationSettingsDangerZone.deleteOrganization")}
                title={t(
                    "OrganizationSettingsPage.OrganizationSettingsDangerZone.deleteOrganizationTitle",
                    { organizationName: organization.name },
                )}
                description={t(
                    "OrganizationSettingsPage.OrganizationSettingsDangerZone.deleteOrganizationDescription",
                )}
                destructive
                mutation={archiveOrganizationMutation}
                onConfirm={handleArchiveOrganization}
            />
        </DangerZone>
    );
}
