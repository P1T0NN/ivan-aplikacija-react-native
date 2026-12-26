// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { OrganizationAvatar } from "@/features/organizations/components/organization-avatar/organization-avatar";
import { OrganizationOwnerBadge } from "@/features/organizations/components/organization-owner-badge/organization-owner-badge";
import { OrganizationRoleBadge } from "@/features/organizations/components/organization-role-badge/organization-role-badge";
import { MyOrganizationCardIsArchived } from "@/components/pages/(protected)/(tabs)/my-organizations/index/organization-card/my-organization-card-is-archived";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";
import { getDaysUntil } from "@/utils/getDaysUntil";
import { getOrganizationHref } from "@/features/organizations/utils/getOrganizationHref";

// TYPES
import type { MyOrganization } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationCardProps = {
    organization: MyOrganization;
    // When the list was fetched (the query's dataUpdatedAt): days until deletion count from it, so render stays pure.
    fetchedAt: number;
};

// One organization in the list: avatar, name, slug and the user's role. Tapping it opens the organization's page.
// An archived one (only its owner sees it) is dimmed, with a red countdown to when it's deleted for good and a
// Restore button, and doesn't open: Rust has no page for an archived organization (it answers 404).
export function MyOrganizationCard({ organization, fetchedAt }: MyOrganizationCardProps) {
    const theme = THEME[useColorScheme()];

    const daysUntilDeletion = organization.deletesAt === null ? null : getDaysUntil(organization.deletesAt, fetchedAt);
    const isArchived = daysUntilDeletion !== null;

    const handleOpenOrganization = () => {
        // Pushed over the whole app (see app/(protected)/_layout.tsx): the organization shows its own tab bar.
        router.push(getOrganizationHref(organization.id));
    };

    return (
        <Pressable
            accessibilityRole="button"
            disabled={isArchived}
            onPress={handleOpenOrganization}
            className={cn(
                "mx-5 mb-3 gap-3 rounded-2xl border border-border bg-card p-4 active:opacity-70",
                isArchived && "border-dashed bg-muted/40",
            )}
        >
            <View className="flex-row items-center gap-3">
                <OrganizationAvatar
                    organizationId={organization.id}
                    name={organization.name}
                    className={cn(isArchived && "opacity-50")}
                />

                <View className={cn("flex-1 gap-0.5", isArchived && "opacity-60")}>
                    <Text className="text-base font-semibold" numberOfLines={1}>
                        {organization.name}
                    </Text>
                    
                    <Text variant="muted" numberOfLines={1}>
                        @{organization.slug}
                    </Text>
                </View>

                {organization.isOwner ? (
                    <OrganizationOwnerBadge />
                ) : (
                    <OrganizationRoleBadge roleName={organization.roleName} className="max-w-32" />
                )}

                {!isArchived && (
                    <SymbolView
                        name={{ ios: "chevron.right", android: "chevron_right" }}
                        size={14}
                        tintColor={theme.mutedForeground}
                    />
                )}
            </View>

            {daysUntilDeletion !== null && (
                <MyOrganizationCardIsArchived
                    organization={organization}
                    daysUntilDeletion={daysUntilDeletion}
                />
            )}
        </Pressable>
    );
}
