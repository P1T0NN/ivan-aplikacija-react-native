// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { ConfirmActionButton } from "@/components/ui/custom-components/confirm-action-button/confirm-action-button";

// MUTATIONS
import { leaveOrganization } from "@/features/organizations/mutations/leaveOrganization";

// TYPES
import type { MyOrganization } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationCardLeaveButtonProps = {
    organization: MyOrganization;
};

// "Leave" on a locked organization's card, for everyone but its owner. Not OrganizationLeaveButton: that one needs the
// open organization, and this one can't be opened. Team leads can leave too while it's locked: nobody can pick a new lead
// then, so Rust gives their teams to the owner, which the "Are you sure?" says.
export function MyOrganizationCardLeaveButton({ organization }: MyOrganizationCardLeaveButtonProps) {
    const { t } = useTranslation();

    const leaveOrganizationMutation = useAppMutation(leaveOrganization, {
        successMessage: t("MyOrganizationsPage.MyOrganizationCardLeaveButton.leftOrganization", {
            organizationName: organization.name,
        }),
    });

    const handleLeaveOrganization = (close: () => void) => {
        leaveOrganizationMutation.mutate(organization.id, { onSuccess: close });
    };

    return (
        <ConfirmActionButton
            label={t("MyOrganizationsPage.MyOrganizationCardLeaveButton.leave")}
            title={t("MyOrganizationsPage.MyOrganizationCardLeaveButton.leaveTitle", {
                organizationName: organization.name,
            })}
            description={t("MyOrganizationsPage.MyOrganizationCardLeaveButton.leaveDescription")}
            destructive
            triggerVariant="outline"
            triggerSize="sm"
            mutation={leaveOrganizationMutation}
            onConfirm={handleLeaveOrganization}
        />
    );
}
