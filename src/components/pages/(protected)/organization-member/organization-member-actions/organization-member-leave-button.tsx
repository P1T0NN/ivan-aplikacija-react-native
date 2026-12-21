// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { leaveOrganization } from "@/features/organizations/mutations/leaveOrganization";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberLeaveButtonProps = {
    organization: OrganizationDetails;
};

// "Leave organization": the signed-in user leaves, from their own member page. Red, after an "Are you sure?".
export function OrganizationMemberLeaveButton({
    organization,
}: OrganizationMemberLeaveButtonProps) {
    const { t } = useTranslation();

    const leaveOrganizationMutation = useAppMutation(leaveOrganization, {
        successMessage: t("OrganizationMemberPage.OrganizationMemberLeaveButton.leftOrganization", {
            organizationName: organization.name,
        }),
        // Out of the organization entirely, back to the user's organizations list: every screen of it would now
        // answer 404. Before the refetch, so its screens don't refetch and fail on the way out.
        onSuccess: () => router.dismissTo("/my-organizations"),
    });

    const handleLeaveOrganization = (close: () => void) => {
        leaveOrganizationMutation.mutate(organization.id, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            label={t("OrganizationMemberPage.OrganizationMemberLeaveButton.leaveOrganization")}
            title={t(
                "OrganizationMemberPage.OrganizationMemberLeaveButton.leaveOrganizationTitle",
                {
                    organizationName: organization.name,
                },
            )}
            description={t(
                "OrganizationMemberPage.OrganizationMemberLeaveButton.leaveOrganizationDescription",
            )}
            destructive
            isPending={leaveOrganizationMutation.isPending}
            errorMessage={leaveOrganizationMutation.errorMessage}
            onOpen={leaveOrganizationMutation.reset}
            onConfirm={handleLeaveOrganization}
        />
    );
}
