// EXPO IMPORTS
import { useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { SheetConfirm } from "@/components/ui/custom-components/sheet-confirm/sheet-confirm";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { transferTeamLead } from "@/features/teams/mutations/transferTeamLead";

// TYPES
import type { TeamMember } from "@/features/teams/types/teamsTypes";

type OrganizationTeamMemberTransferLeadProps = {
    member: TeamMember;
    // Back to the actions.
    onCancel: () => void;
    // Closes the sheet.
    onClose: () => void;
};

// "Make team lead", after its "Are you sure?": this member leads the team and the old lead becomes a normal member. An old
// lead who isn't the owner can't manage the team anymore, so the "+" and the tappable cards go away with the refetch.
export function OrganizationTeamMemberTransferLead({
    member,
    onCancel,
    onClose,
}: OrganizationTeamMemberTransferLeadProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();
    const { teamId } = useLocalSearchParams<{ teamId: string }>();

    const transferLeadMutation = useAppMutation(transferTeamLead, {
        successMessage: t("OrganizationTeamMembersPage.OrganizationTeamMemberTransferLead.transferred", {
            name: member.name,
        }),
        // Before the refetch, so the list changes with the sheet out of the way.
        onSuccess: onClose,
    });

    const handleConfirm = () => {
        transferLeadMutation.mutate({ organizationId, teamId, userId: member.userId });
    };

    return (
        <SheetConfirm
            title={t("OrganizationTeamMembersPage.OrganizationTeamMemberTransferLead.title", {
                name: member.name,
            })}
            description={t(
                "OrganizationTeamMembersPage.OrganizationTeamMemberTransferLead.description",
            )}
            label={t("OrganizationTeamMembersPage.OrganizationTeamMemberTransferLead.confirm")}
            isPending={transferLeadMutation.isPending}
            errorMessage={transferLeadMutation.errorMessage}
            onCancel={onCancel}
            onConfirm={handleConfirm}
        />
    );
}
