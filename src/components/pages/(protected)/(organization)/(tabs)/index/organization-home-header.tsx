// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationAvatar } from "@/features/organizations/components/organization-avatar/organization-avatar";
import { OrganizationOwnerBadge } from "@/features/organizations/components/organization-owner-badge/organization-owner-badge";
import { OrganizationRoleBadge } from "@/features/organizations/components/organization-role-badge/organization-role-badge";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// Top of the organization's Home: which organization is open, with the same avatar as in the user's list, and their role.
export function OrganizationHomeHeader() {
    const organization = useCurrentOrganization();

    return (
        <View className="flex-row items-center gap-4">
            <OrganizationAvatar organizationId={organization.id} name={organization.name} />

            <View className="flex-1 items-start gap-1.5">
                <Text className="text-2xl font-bold tracking-tight" numberOfLines={2}>
                    {organization.name}
                </Text>

                {organization.isOwner ? (
                    <OrganizationOwnerBadge />
                ) : (
                    <OrganizationRoleBadge roleName={organization.roleName} className="max-w-48" />
                )}
            </View>
        </View>
    );
}
