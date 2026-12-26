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
import { removeTeamMember } from "@/features/teams/mutations/removeTeamMember";

// TYPES
import type { TeamMember } from "@/features/teams/types/teamsTypes";

type OrganizationTeamMemberRemoveProps = {
    member: TeamMember;
    // Back to the actions.
    onCancel: () => void;
    // Closes the sheet.
    onClose: () => void;
};

// "Remove from team", after its "Are you sure?". The sheet closes once Rust removed them.
export function OrganizationTeamMemberRemove({
    member,
    onCancel,
    onClose,
}: OrganizationTeamMemberRemoveProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();
    const { teamId } = useLocalSearchParams<{ teamId: string }>();

    const removeMemberMutation = useAppMutation(removeTeamMember, {
        successMessage: t("OrganizationTeamMembersPage.OrganizationTeamMemberRemove.removed", {
            name: member.name,
        }),
    });

    const handleConfirm = () => {
        removeMemberMutation.mutate(
            { organizationId, teamId, userId: member.userId },
            { onSuccess: onClose },
        );
    };

    return (
        <SheetConfirm
            title={t("OrganizationTeamMembersPage.OrganizationTeamMemberRemove.title", {
                name: member.name,
            })}
            description={t("OrganizationTeamMembersPage.OrganizationTeamMemberRemove.description")}
            label={t("OrganizationTeamMembersPage.OrganizationTeamMemberRemove.confirm")}
            destructive
            isPending={removeMemberMutation.isPending}
            errorMessage={removeMemberMutation.errorMessage}
            onCancel={onCancel}
            onConfirm={handleConfirm}
        />
    );
}
