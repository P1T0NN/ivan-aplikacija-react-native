// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { leaveOrganization } from "@/features/organizations/mutations/leaveOrganization";

// "Leave organization": the signed-in user leaves. Red, after an "Are you sure?". On the user's own member page and in
// Settings. Not for the owner, who can't leave: whoever shows it checks that.
export function OrganizationLeaveButton() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    const leaveOrganizationMutation = useAppMutation(leaveOrganization, {
        successMessage: t("OrganizationsFeature.OrganizationLeaveButton.leftOrganization", {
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
            label={t("OrganizationsFeature.OrganizationLeaveButton.leaveOrganization")}
            title={t(
                "OrganizationsFeature.OrganizationLeaveButton.leaveOrganizationTitle",
                {
                    organizationName: organization.name,
                },
            )}
            description={t(
                "OrganizationsFeature.OrganizationLeaveButton.leaveOrganizationDescription",
            )}
            destructive
            mutation={leaveOrganizationMutation}
            onConfirm={handleLeaveOrganization}
        />
    );
}
