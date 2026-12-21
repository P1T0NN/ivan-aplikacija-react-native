// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { archiveOrganization } from "@/features/organizations/mutations/archiveOrganization";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationSettingsArchiveButtonProps = {
    organization: OrganizationDetails;
};

// "Delete organization", owner only (the screen decides whether it shows), red and set apart in a danger zone.
// It's archived, not gone: the owner can restore it from the Organizations list for 30 days.
export function MyOrganizationSettingsArchiveButton({
    organization,
}: MyOrganizationSettingsArchiveButtonProps) {
    const { t } = useTranslation();

    const archiveOrganizationMutation = useAppMutation(archiveOrganization, {
        successMessage: t(
            "MyOrganizationSettingsPage.MyOrganizationSettingsArchiveButton.organizationDeleted",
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
        <View className="gap-2">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("MyOrganizationSettingsPage.MyOrganizationSettingsArchiveButton.dangerTitle")}
            </Text>

            <ConfirmActionButton
                label={t("MyOrganizationSettingsPage.MyOrganizationSettingsArchiveButton.deleteOrganization")}
                title={t(
                    "MyOrganizationSettingsPage.MyOrganizationSettingsArchiveButton.deleteOrganizationTitle",
                    { organizationName: organization.name },
                )}
                description={t(
                    "MyOrganizationSettingsPage.MyOrganizationSettingsArchiveButton.deleteOrganizationDescription",
                )}
                destructive
                isPending={archiveOrganizationMutation.isPending}
                errorMessage={archiveOrganizationMutation.errorMessage}
                onOpen={archiveOrganizationMutation.reset}
                onConfirm={handleArchiveOrganization}
            />
        </View>
    );
}
