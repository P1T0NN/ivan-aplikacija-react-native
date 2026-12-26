// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { DangerZone } from "@/components/ui/custom-components/danger-zone/danger-zone";
import { OrganizationLeaveButton } from "@/features/organizations/components/organization-leave-button/organization-leave-button";
import { OrganizationMemberChangeRole } from "@/components/pages/(protected)/(organization)/members/[userId]/member-actions/organization-member-change-role";
import { OrganizationMemberRemoveButton } from "@/components/pages/(protected)/(organization)/members/[userId]/member-actions/organization-member-remove-button";
import { OrganizationMemberTransferOwnership } from "@/components/pages/(protected)/(organization)/members/[userId]/member-actions/organization-member-transfer-ownership";

// TYPES
import type { OrganizationMemberDetails } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberActionsProps = {
    member: OrganizationMemberDetails;
};

// What the signed-in user can do to this member: change their role, transfer ownership to them, remove them, or leave
// (on their own page). Rust decides which and sends it with the member (OrganizationMemberDetails).
// The hard-to-undo ones (remove, leave) go last, in the Danger zone card. Nothing allowed: nothing shown.
// Each action owns its mutation; this component only decides which ones show.
export function OrganizationMemberActions({ member }: OrganizationMemberActionsProps) {
    const { t } = useTranslation();

    const { canChangeRole, canTransferOwnership, canRemove, canLeave } = member;

    const hasManageActions = canChangeRole || canTransferOwnership;
    const hasDangerActions = canRemove || canLeave;

    if (!hasManageActions && !hasDangerActions) return null;

    // Never both: leaving is on the user's own page, removing on someone else's.
    const dangerDescription = canLeave
        ? t("OrganizationMemberPage.OrganizationMemberActions.leaveDescription")
        : t("OrganizationMemberPage.OrganizationMemberActions.removeDescription");

    return (
        <View className="gap-6">
            {hasManageActions && (
                <View className="gap-2">
                    <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                        {t("OrganizationMemberPage.OrganizationMemberActions.manageTitle")}
                    </Text>

                    <View className="gap-3">
                        {canChangeRole && (
                            <OrganizationMemberChangeRole member={member} />
                        )}

                        {canTransferOwnership && (
                            <OrganizationMemberTransferOwnership member={member} />
                        )}
                    </View>
                </View>
            )}

            {hasDangerActions && (
                <DangerZone description={dangerDescription}>
                    {canRemove && (
                        <OrganizationMemberRemoveButton member={member} />
                    )}

                    {canLeave && <OrganizationLeaveButton />}
                </DangerZone>
            )}
        </View>
    );
}
