// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";
import { OrganizationOwnerBadge } from "@/features/organizations/components/organization-owner-badge/organization-owner-badge";
import { OrganizationRoleBadge } from "@/features/organizations/components/organization-role-badge/organization-role-badge";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { formatMonthYear } from "@/utils/formatMonthYear";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberCardProps = {
    member: OrganizationMember;
};

// One member: avatar, name (with "You" on the user's own card), email, when they joined, and their role.
// Tapping it opens the member's page.
export function OrganizationMemberCard({ member }: OrganizationMemberCardProps) {
    const { t, i18n } = useTranslation();

    const { data: session } = authClient.useSession();
    const isCurrentUser = member.userId === session?.user.id;

    const theme = THEME[useColorScheme()];
    const { id: organizationId } = useCurrentOrganization();

    const handleOpenMember = () => {
        // Pushed over the organization (see app/(protected)/_layout.tsx); its "<" comes back here.
        router.push({
            pathname: "/[organizationId]/members/[userId]",
            params: { organizationId, userId: member.userId },
        });
    };

    return (
        <Pressable
            accessibilityRole="button"
            onPress={handleOpenMember}
            className="mx-5 mb-3 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4 active:opacity-70"
        >
            <OrganizationMemberAvatar name={member.name} image={member.image} />

            <View className="flex-1 gap-0.5">
                <View className="flex-row items-center gap-2">
                    <Text className="shrink text-base font-semibold" numberOfLines={1}>
                        {member.name}
                    </Text>

                    {isCurrentUser && (
                        <OrganizationYouIndicator />
                    )}
                </View>

                <Text variant="muted" numberOfLines={1}>
                    {member.email}
                </Text>
                
                <Text className="text-xs text-muted-foreground">
                    {t("OrganizationMembersPage.OrganizationMemberCard.joined", { date: formatMonthYear(member.joinedAt, i18n.language) })}
                </Text>
            </View>

            {member.isOwner ? (
                <OrganizationOwnerBadge />
            ) : (
                <OrganizationRoleBadge roleName={member.roleName} className="max-w-28" />
            )}

            <SymbolView
                name={{ ios: "chevron.right", android: "chevron_right" }}
                size={14}
                tintColor={theme.mutedForeground}
            />
        </Pressable>
    );
}
