// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";
import { DangerZone } from "@/components/ui/custom-components/danger-zone/danger-zone";

// MUTATIONS
import { archiveOrganization } from "@/features/organizations/mutations/archiveOrganization";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationSettingsDangerZoneProps = {
    organization: OrganizationDetails;
};

// The last section of Settings, owner only (the screen decides whether it shows): "Delete organization" in the
// Danger zone card, like Profile's. It asks first. It's archived, not gone: the owner can restore it from the
// Organizations list for 30 days.
export function MyOrganizationSettingsDangerZone({ organization }: MyOrganizationSettingsDangerZoneProps) {
    const { t } = useTranslation();

    const archiveOrganizationMutation = useAppMutation(archiveOrganization, {
        successMessage: t(
            "MyOrganizationSettingsPage.MyOrganizationSettingsDangerZone.organizationDeleted",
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
        <DangerZone description={t("MyOrganizationSettingsPage.MyOrganizationSettingsDangerZone.description")}>
            <ConfirmActionButton
                label={t("MyOrganizationSettingsPage.MyOrganizationSettingsDangerZone.deleteOrganization")}
                title={t(
                    "MyOrganizationSettingsPage.MyOrganizationSettingsDangerZone.deleteOrganizationTitle",
                    { organizationName: organization.name },
                )}
                description={t(
                    "MyOrganizationSettingsPage.MyOrganizationSettingsDangerZone.deleteOrganizationDescription",
                )}
                destructive
                isPending={archiveOrganizationMutation.isPending}
                errorMessage={archiveOrganizationMutation.errorMessage}
                onOpen={archiveOrganizationMutation.reset}
                onConfirm={handleArchiveOrganization}
            />
        </DangerZone>
    );
}
