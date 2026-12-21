// REACT NATIVE IMPORTS
import { View } from "react-native";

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
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationYouPermissionsProps = {
    organization: OrganizationDetails;
};

// What the user's role lets them do here. The owner can do everything (Rust sends no list for them), so they get one
// row saying so; anyone else gets their role's permissions in one card per section (Members, Roles, Organization),
// leaving out sections where they have none.
export function MyOrganizationYouPermissions({ organization }: MyOrganizationYouPermissionsProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const grantedPermissionOptions = ORGANIZATION_PERMISSION_OPTIONS.filter((permissionOption) =>
        organization.permissions.includes(permissionOption.permission),
    );
    const hasNoPermissions = !organization.isOwner && grantedPermissionOptions.length === 0;

    // The sections with at least one permission the role has, each with those permissions.
    const grantedPermissionGroups = ORGANIZATION_PERMISSION_GROUP_OPTIONS.map((groupOption) => ({
        ...groupOption,
        permissionOptions: grantedPermissionOptions.filter(
            (permissionOption) => permissionOption.group === groupOption.group,
        ),
    })).filter((permissionGroup) => permissionGroup.permissionOptions.length > 0);

    return (
        <View className="gap-3">
            <Text variant="muted" className="px-1 text-xs font-medium uppercase">
                {t("MyOrganizationYouPage.MyOrganizationYouPermissions.title")}
            </Text>

            {(organization.isOwner || hasNoPermissions) && (
                <View className="rounded-2xl border border-border bg-card px-4">
                    {organization.isOwner && (
                        <View className="flex-row items-center gap-3 py-3.5">
                            <SymbolView
                                name={{ ios: "checkmark.seal.fill", android: "verified" }}
                                size={18}
                                tintColor={theme.foreground}
                            />
                            <View className="flex-1 gap-0.5">
                                <Text className="font-medium">
                                    {t("MyOrganizationYouPage.MyOrganizationYouPermissions.everything")}
                                </Text>
                                <Text variant="muted">
                                    {t("MyOrganizationYouPage.MyOrganizationYouPermissions.ownerDescription")}
                                </Text>
                            </View>
                        </View>
                    )}

                    {hasNoPermissions && (
                        <Text variant="muted" className="py-3.5">
                            {t("MyOrganizationYouPage.MyOrganizationYouPermissions.none")}
                        </Text>
                    )}
                </View>
            )}

            {!organization.isOwner &&
                grantedPermissionGroups.map((permissionGroup) => (
                    <View key={permissionGroup.group} className="gap-2">
                        <Text variant="muted" className="px-1 text-xs font-medium">
                            {t(permissionGroup.label)}
                        </Text>

                        <View className="rounded-2xl border border-border bg-card px-4">
                            {permissionGroup.permissionOptions.map((permissionOption, index) => (
                                <View key={permissionOption.permission}>
                                    {index > 0 && <Separator />}

                                    <View className="flex-row items-center gap-3 py-3.5">
                                        <SymbolView
                                            name={permissionOption.icon}
                                            size={18}
                                            tintColor={theme.mutedForeground}
                                        />
                                        <Text className="flex-1">{t(permissionOption.label)}</Text>
                                        <SymbolView
                                            name={{ ios: "checkmark", android: "check" }}
                                            size={14}
                                            tintColor={theme.foreground}
                                        />
                                    </View>
                                </View>
                            ))}
                        </View>
                    </View>
                ))}
        </View>
    );
}
