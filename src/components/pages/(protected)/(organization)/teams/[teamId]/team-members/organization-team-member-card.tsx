// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";
import { TeamLeadBadge } from "@/features/teams/components/team-lead-badge/team-lead-badge";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { formatMonthYear } from "@/utils/formatMonthYear";

// TYPES
import type { TeamMember } from "@/features/teams/types/teamsTypes";

type OrganizationTeamMemberCardProps = {
    member: TeamMember;
    // The signed-in user leads the team or owns the organization.
    canManage: boolean;
    // Opens the sheet with what they can do to this member.
    onManage: (member: TeamMember) => void;
};

// One member of the team: avatar, name (with "You" on the user's own card), when they joined the team, and a "Lead"
// badge on its lead. For who manages the team, tapping it opens the actions ("…" says so), except on the lead: they can't
// be removed or made lead again. No email: Rust leaves it out, since seeing emails needs view_members.
export function OrganizationTeamMemberCard({
    member,
    canManage,
    onManage,
}: OrganizationTeamMemberCardProps) {
    const { t, i18n } = useTranslation();

    const theme = THEME[useColorScheme()];
    const { data: session } = authClient.useSession();

    const isCurrentUser = member.userId === session?.user.id;
    const isManageable = canManage && !member.isLead;
    const accessibilityRole = isManageable ? "button" : undefined;

    const handleManage = () => {
        onManage(member);
    };

    return (
        <Pressable
            accessibilityRole={accessibilityRole}
            disabled={!isManageable}
            onPress={handleManage}
            className="mx-5 mb-3 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4 active:opacity-70"
        >
            <OrganizationMemberAvatar name={member.name} image={member.image} />

            <View className="flex-1 gap-0.5">
                <View className="flex-row items-center gap-2">
                    <Text className="shrink text-base font-semibold" numberOfLines={1}>
                        {member.name}
                    </Text>

                    {isCurrentUser && <OrganizationYouIndicator />}
                </View>

                <Text className="text-xs text-muted-foreground">
                    {t("OrganizationTeamMembersPage.OrganizationTeamMemberCard.joined", {
                        date: formatMonthYear(member.joinedAt, i18n.language),
                    })}
                </Text>
            </View>

            {member.isLead && <TeamLeadBadge />}

            {isManageable && (
                <SymbolView
                    name={{ ios: "ellipsis", android: "more_horiz" }}
                    size={18}
                    tintColor={theme.mutedForeground}
                />
            )}
        </Pressable>
    );
}
