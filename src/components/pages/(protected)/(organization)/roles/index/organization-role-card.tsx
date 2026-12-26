// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { OrganizationOwnerBadge } from "@/features/organizations/components/organization-owner-badge/organization-owner-badge";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// TYPES
import type { OrganizationRole } from "@/features/organizations/types/organizationsTypes";

type OrganizationRoleCardProps = {
    role: OrganizationRole;
};

// One role: its name, with an "Owner" badge on the owner role and a "Default" badge on the one new members get.
// Tapping it opens the role's page (read-only for the owner role).
export function OrganizationRoleCard({ role }: OrganizationRoleCardProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const theme = THEME[useColorScheme()];

    const handleOpenRole = () => {
        // Pushed over the roles list (see app/(protected)/_layout.tsx); its "<" comes back here.
        router.push({
            pathname: "/[organizationId]/roles/[roleId]",
            params: { organizationId, roleId: role.id },
        });
    };

    return (
        <Pressable
            accessibilityRole="button"
            onPress={handleOpenRole}
            className="mx-5 mb-3 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4 active:opacity-70"
        >
            <View className="size-10 items-center justify-center rounded-full bg-muted">
                <SymbolView
                    name={{ ios: "shield", android: "shield" }}
                    size={18}
                    tintColor={theme.foreground}
                />
            </View>

            <Text className="flex-1 text-base font-semibold" numberOfLines={1}>
                {role.name}
            </Text>

            {role.isOwner && <OrganizationOwnerBadge />}

            {role.isDefault && (
                <Badge variant="secondary">
                    <Text>{t("OrganizationRolesPage.OrganizationRoleCard.default")}</Text>
                </Badge>
            )}

            <SymbolView
                name={{ ios: "chevron.right", android: "chevron_right" }}
                size={14}
                tintColor={theme.mutedForeground}
            />
        </Pressable>
    );
}
