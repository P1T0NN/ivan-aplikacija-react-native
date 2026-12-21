// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";
import { useOptimisticMutation } from "@/lib/tanstackQuery/useOptimisticMutation";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { BottomSheetTrigger } from "@/components/ui/custom-components/bottom-sheet-trigger/bottom-sheet-trigger";
import { OrganizationMemberRolePicker } from "@/components/pages/(protected)/organization-member/organization-member-role-picker";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// MUTATIONS
import { updateOrganizationMemberRole } from "@/features/organizations/mutations/updateOrganizationMemberRole";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberChangeRoleProps = {
    organizationId: string;
    member: OrganizationMember;
};

// "Change role": opens a sheet with the organization's roles and gives the member the one picked.
export function OrganizationMemberChangeRole({
    organizationId,
    member,
}: OrganizationMemberChangeRoleProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const updateRoleMutation = useOptimisticMutation(updateOrganizationMemberRole, {
        successMessage: t("OrganizationMemberPage.OrganizationMemberChangeRole.roleChanged"),
    });

    // The sheet closes right away: the new role already shows, so there's nothing to wait for.
    const handleSelectRole = (roleId: string, close: () => void) => {
        updateRoleMutation.mutate({ organizationId, userId: member.userId, roleId });
        close();
    };

    return (
        <BottomSheetTrigger
            trigger={
                <>
                    <SymbolView
                        name={{ ios: "person.badge.key", android: "badge" }}
                        size={16}
                        tintColor={theme.foreground}
                    />
                    <Text>
                        {t("OrganizationMemberPage.OrganizationMemberChangeRole.changeRole")}
                    </Text>
                </>
            }
            isPending={updateRoleMutation.isPending}
            onOpen={updateRoleMutation.reset}
        >
            {(close) => (
                <OrganizationMemberRolePicker
                    organizationId={organizationId}
                    currentRoleId={member.roleId}
                    isChangingRolePending={updateRoleMutation.isPending}
                    errorMessage={updateRoleMutation.errorMessage}
                    onSelectRole={(roleId) => handleSelectRole(roleId, close)}
                />
            )}
        </BottomSheetTrigger>
    );
}
