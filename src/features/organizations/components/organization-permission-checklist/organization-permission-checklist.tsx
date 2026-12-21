// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

// DATA
import {
    ORGANIZATION_PERMISSION_GROUP_OPTIONS,
    ORGANIZATION_PERMISSION_OPTIONS,
} from "@/features/organizations/data/organizationPermissionsData";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { OrganizationPermission } from "@/features/organizations/types/organizationsTypes";

type OrganizationPermissionChecklistProps = {
    // The permissions checked.
    selectedPermissions: readonly OrganizationPermission[];
    // Called with the permission tapped: the caller checks or unchecks it.
    onTogglePermission: (permission: OrganizationPermission) => void;
    // While the role is being saved.
    disabled?: boolean;
};

// Every permission a role can have, under a "Permissions" heading, in one card per section (Members, Roles,
// Organization), each row with its icon and a checkmark when it's checked. Tapping a row checks or unchecks it. Used
// to create and to edit a role.
export function OrganizationPermissionChecklist({
    selectedPermissions,
    onTogglePermission,
    disabled = false,
}: OrganizationPermissionChecklistProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    return (
        <View className="gap-4">
            <Text className="px-1 font-semibold">
                {t("OrganizationsFeature.OrganizationPermissionChecklist.title")}
            </Text>

            {ORGANIZATION_PERMISSION_GROUP_OPTIONS.map((groupOption) => {
                const groupPermissionOptions = ORGANIZATION_PERMISSION_OPTIONS.filter(
                    (permissionOption) => permissionOption.group === groupOption.group,
                );

                return (
                    <View key={groupOption.group} className="gap-2">
                        <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                            {t(groupOption.label)}
                        </Text>

                        <View className="rounded-2xl border border-border bg-card px-4">
                            {groupPermissionOptions.map((permissionOption, index) => {
                                const isSelected = selectedPermissions.includes(permissionOption.permission);
                                const accessibilityState = { checked: isSelected, disabled };
                                const checkmarkIcon = isSelected
                                    ? ({ ios: "checkmark.circle.fill", android: "check_circle" } as const)
                                    : ({ ios: "circle", android: "radio_button_unchecked" } as const);
                                const checkmarkColor = isSelected ? theme.primary : theme.mutedForeground;

                                const handleToggle = () => {
                                    onTogglePermission(permissionOption.permission);
                                };

                                return (
                                    <View key={permissionOption.permission}>
                                        {index > 0 && <Separator />}

                                        <Pressable
                                            accessibilityRole="checkbox"
                                            accessibilityState={accessibilityState}
                                            disabled={disabled}
                                            onPress={handleToggle}
                                            className="min-h-12 flex-row items-center gap-3 py-3.5 active:opacity-70"
                                        >
                                            <SymbolView
                                                name={permissionOption.icon}
                                                size={18}
                                                tintColor={theme.mutedForeground}
                                            />
                                            <Text className="flex-1">{t(permissionOption.label)}</Text>
                                            <SymbolView
                                                name={checkmarkIcon}
                                                size={20}
                                                tintColor={checkmarkColor}
                                            />
                                        </Pressable>
                                    </View>
                                );
                            })}
                        </View>
                    </View>
                );
            })}
        </View>
    );
}
