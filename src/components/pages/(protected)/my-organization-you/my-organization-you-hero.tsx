// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationAvatar } from "@/features/organizations/components/organization-avatar/organization-avatar";
import { OrganizationOwnerBadge } from "@/features/organizations/components/organization-owner-badge/organization-owner-badge";
import { OrganizationRoleBadge } from "@/features/organizations/components/organization-role-badge/organization-role-badge";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationYouHeroProps = {
    organization: OrganizationDetails;
};

// Top of the organization's You tab: large avatar (same color as its card in the list), name, slug and the user's role.
export function MyOrganizationYouHero({ organization }: MyOrganizationYouHeroProps) {
    return (
        <View className="items-center gap-4 px-6 pb-2 pt-4">
            <OrganizationAvatar
                organizationId={organization.id}
                name={organization.name}
                size="large"
            />

            <View className="items-center gap-1">
                <Text className="text-center text-2xl font-bold tracking-tight">
                    {organization.name}
                </Text>
                
                <Text variant="muted" className="text-center">
                    @{organization.slug}
                </Text>
            </View>

            {organization.isOwner ? (
                <OrganizationOwnerBadge />
            ) : (
                <OrganizationRoleBadge roleName={organization.roleName} className="max-w-48" />
            )}
        </View>
    );
}
