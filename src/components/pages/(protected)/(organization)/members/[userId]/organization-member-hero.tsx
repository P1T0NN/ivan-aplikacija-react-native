// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { CopyButton } from "@/components/ui/custom-components/copy-button/copy-button";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";
import { OrganizationOwnerBadge } from "@/features/organizations/components/organization-owner-badge/organization-owner-badge";
import { OrganizationRoleBadge } from "@/features/organizations/components/organization-role-badge/organization-role-badge";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberHeroProps = {
    member: OrganizationMember;
};

// Top of a member's page: large avatar (photo or initials), name, email and role. Tapping the email copies it
// (CopyButton), so it can be pasted into a mail app.
export function OrganizationMemberHero({ member }: OrganizationMemberHeroProps) {
    const { data: session } = authClient.useSession();
    const isCurrentUser = member.userId === session?.user.id;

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

                <CopyButton value={member.email} className="items-center">
                    <Text variant="muted" className="text-center" numberOfLines={1}>
                        {member.email}
                    </Text>
                </CopyButton>
            </View>

            {member.isOwner ? (
                <OrganizationOwnerBadge />
            ) : (
                <OrganizationRoleBadge roleName={member.roleName} className="max-w-48" />
            )}
        </View>
    );
}
