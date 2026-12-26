// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { BottomSheetTrigger } from "@/components/ui/custom-components/bottom-sheet-trigger/bottom-sheet-trigger";
import { OrganizationMemberRolePicker } from "@/components/pages/(protected)/(organization)/members/[userId]/organization-member-role-picker";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberChangeRoleProps = {
    member: OrganizationMember;
};

// "Change role": opens a sheet with the organization's roles and gives the member the one picked.
export function OrganizationMemberChangeRole({ member }: OrganizationMemberChangeRoleProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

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
        >
            {(close) => <OrganizationMemberRolePicker member={member} onClose={close} />}
        </BottomSheetTrigger>
    );
}
