// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationMemberChangeRole } from "@/components/pages/(protected)/organization-member/organization-member-actions/organization-member-change-role";
import { OrganizationMemberLeaveButton } from "@/components/pages/(protected)/organization-member/organization-member-actions/organization-member-leave-button";
import { OrganizationMemberRemoveButton } from "@/components/pages/(protected)/organization-member/organization-member-actions/organization-member-remove-button";
import { OrganizationMemberTransferOwnership } from "@/components/pages/(protected)/organization-member/organization-member-actions/organization-member-transfer-ownership";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// TYPES
import type {
    OrganizationDetails,
    OrganizationMember,
} from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberActionsProps = {
    // The organization as the signed-in user sees it: their role and permissions decide which actions show.
    organization: OrganizationDetails;
    member: OrganizationMember;
    isCurrentUser: boolean;
};

// What the signed-in user can do to this member, each shown only when Rust would allow it (the same rules), so no
// button leads to a 403 or 409:
// - Change role: with change_member_roles, never for the owner (only an ownership transfer changes the owner).
// - Transfer ownership: only the owner, on someone else's page.
// - Remove: with remove_members, never the owner, never yourself (that's Leave).
// - Leave: on your own page, unless you're the owner (they must transfer ownership first).
// The hard-to-undo ones (remove, leave) are red and set apart at the bottom. Nothing allowed: nothing shown.
// Each action owns its mutation; this component only decides which ones show.
export function OrganizationMemberActions({
    organization,
    member,
    isCurrentUser,
}: OrganizationMemberActionsProps) {
    const { t } = useTranslation();

    const canChangeRole = hasOrganizationPermission(organization, "change_member_roles") && !member.isOwner;
    const canTransferOwnership = organization.isOwner && !isCurrentUser;
    
    const canRemove =
        hasOrganizationPermission(organization, "remove_members") &&
        !member.isOwner &&
        !isCurrentUser;
    
    const canLeave = isCurrentUser && !member.isOwner;

    const hasManageActions = canChangeRole || canTransferOwnership;
    const hasDangerActions = canRemove || canLeave;

    if (!hasManageActions && !hasDangerActions) return null;

    return (
        <View className="gap-6">
            {hasManageActions && (
                <View className="gap-2">
                    <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                        {t("OrganizationMemberPage.OrganizationMemberActions.manageTitle")}
                    </Text>

                    <View className="gap-3">
                        {canChangeRole && (
                            <OrganizationMemberChangeRole
                                organizationId={organization.id}
                                member={member}
                            />
                        )}

                        {canTransferOwnership && (
                            <OrganizationMemberTransferOwnership
                                organizationId={organization.id}
                                member={member}
                            />
                        )}
                    </View>
                </View>
            )}

            {hasDangerActions && (
                <View className="gap-2">
                    <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                        {t("OrganizationMemberPage.OrganizationMemberActions.dangerTitle")}
                    </Text>

                    {canRemove && (
                        <OrganizationMemberRemoveButton
                            organization={organization}
                            member={member}
                        />
                    )}

                    {canLeave && <OrganizationMemberLeaveButton organization={organization} />}
                </View>
            )}
        </View>
    );
}
