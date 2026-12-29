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
import { MyOrganizationCardIsLocked } from "@/components/pages/(protected)/(tabs)/my-organizations/index/organization-card/my-organization-card-is-locked";
import { MyOrganizationCardIsPaused } from "@/components/pages/(protected)/(tabs)/my-organizations/index/organization-card/my-organization-card-is-paused";
import { MyOrganizationCardLocksAt } from "@/components/pages/(protected)/(tabs)/my-organizations/index/organization-card/my-organization-card-locks-at";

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
    // When the list was fetched (the query's dataUpdatedAt): days until deletion, and days left of a trial, count from it,
    // so render stays pure.
    fetchedAt: number;
};

// One organization in the list: avatar, name, slug and the user's role. Tapping it opens the organization's page.
// An archived one (only its owner sees it) is dimmed, with a red countdown to when it's deleted for good and a
// Restore button, and doesn't open: Rust has no page for an archived organization (it answers 404).
// A locked one (not paid for) is dimmed too and doesn't open, not even for its owner: they see why, with Pay and Delete,
// everyone else only that it's unavailable for now, with Leave.
export function MyOrganizationCard({ organization, fetchedAt }: MyOrganizationCardProps) {
    const theme = THEME[useColorScheme()];

    const daysUntilDeletion = organization.deletesAt === null ? null : getDaysUntil(organization.deletesAt, fetchedAt);
    const isArchived = daysUntilDeletion !== null;

    const { isLocked, lockReason, locksAt, locksAtReason } = organization;
    const canOpen = !isArchived && !isLocked;
    // Rust sends the reason only to the owner. Going by the reason, not by isOwner, a member can never see it.
    const isLockedForOwner = isLocked && lockReason !== null;
    const isLockedForMember = isLocked && lockReason === null;

    const handleOpenOrganization = () => {
        // Pushed over the whole app (see app/(protected)/_layout.tsx): the organization shows its own tab bar.
        router.push(getOrganizationHref(organization.id));
    };

    return (
        <Pressable
            // Off when it can't be opened: as one element, it would hide its buttons from screen readers.
            accessible={canOpen}
            accessibilityRole="button"
            disabled={!canOpen}
            onPress={handleOpenOrganization}
            className={cn(
                "mx-5 mb-3 gap-3 rounded-2xl border border-border bg-card p-4 active:opacity-70",
                !canOpen && "border-dashed bg-muted/40",
            )}
        >
            <View className="flex-row items-center gap-3">
                <OrganizationAvatar
                    organizationId={organization.id}
                    name={organization.name}
                    className={cn(!canOpen && "opacity-50")}
                />

                <View className={cn("flex-1 gap-0.5", !canOpen && "opacity-60")}>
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

                {canOpen && (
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

            {isLockedForOwner && (
                <MyOrganizationCardIsLocked organization={organization} lockReason={lockReason} />
            )}

            {isLockedForMember && <MyOrganizationCardIsPaused organization={organization} />}

            {canOpen && locksAt !== null && (
                <MyOrganizationCardLocksAt
                    locksAt={locksAt}
                    locksAtReason={locksAtReason}
                    fetchedAt={fetchedAt}
                />
            )}
        </Pressable>
    );
}
