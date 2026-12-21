// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";
import { OrganizationOwnerBadge } from "@/features/organizations/components/organization-owner-badge/organization-owner-badge";
import { OrganizationRoleBadge } from "@/features/organizations/components/organization-role-badge/organization-role-badge";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberHeroProps = {
    member: OrganizationMember;
    // The signed-in user's own page gets a "You" tag next to the name.
    isCurrentUser: boolean;
};

// Top of a member's page: large avatar (photo or initials), name, email and role.
export function OrganizationMemberHero({ member, isCurrentUser }: OrganizationMemberHeroProps) {
    return (
        <View className="items-center gap-4 px-6 pb-2 pt-4">
            <OrganizationMemberAvatar name={member.name} image={member.image} size="large" />

            <View className="items-center gap-1">
                <View className="flex-row items-center gap-2">
                    <Text
                        className="shrink text-center text-2xl font-bold tracking-tight"
                        numberOfLines={2}
                    >
                        {member.name}
                    </Text>

                    {isCurrentUser && (
                        <OrganizationYouIndicator />
                    )}
                </View>

                <Text variant="muted" className="text-center" numberOfLines={1}>
                    {member.email}
                </Text>
            </View>

            {member.isOwner ? (
                <OrganizationOwnerBadge />
            ) : (
                <OrganizationRoleBadge roleName={member.roleName} className="max-w-48" />
            )}
        </View>
    );
}
