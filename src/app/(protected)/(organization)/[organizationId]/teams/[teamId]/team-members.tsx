// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { Platform, View } from "react-native";

// EXPO IMPORTS
import { Stack, router, useLocalSearchParams } from "expo-router";
import AddIcon from "@expo/material-symbols/add.xml";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { OrganizationTeamMemberCard } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-members/organization-team-member-card";
import { OrganizationTeamMemberSheet } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-members/member-sheet/organization-team-member-sheet";
import { OrganizationTeamMembersEmpty } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-members/organization-team-members-empty";
import { OrganizationTeamMembersHeader } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-members/organization-team-members-header";
import { OrganizationTeamMembersLoading } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-members/loading/organization-team-members-loading";

// HOOKS
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchTeamMembersQuery } from "@/features/teams/queries/fetchTeamMembersQuery";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// TYPES
import type { TeamMember } from "@/features/teams/types/teamsTypes";

// Everyone in one team, one page at a time, the lead first (Rust orders them), with a search by name. Opened from "View all Team Members" on
// the team's page; "<" goes back there. The team's lead and the owner get a "+" in the native header to add people,
// and can tap a member to make them the lead or remove them (one sheet for the whole list).
// Rust decides who may see it, like the team itself, and answers 404 to anyone else. Opened by its URL, so both ids come
// as route params.
export default function OrganizationTeamMembersPage() {
    const { t } = useTranslation();

    const { organizationId, teamId } = useLocalSearchParams<{
        organizationId: string;
        teamId: string;
    }>();

    const { page, setPage, search, setSearch, queryInput } = usePagination();

    // Whose actions the sheet shows; null while it's closed.
    const [managedMember, setManagedMember] = useState<TeamMember | null>(null);

    const teamMembersQuery = useQuery({
        queryKey: teamsQueryKeys.teamMembersPage(organizationId, teamId, queryInput),
        queryFn: () => fetchTeamMembersQuery(organizationId, teamId, queryInput),
        placeholderData: keepPreviousData,
    });

    // Rust says so with the members: the team's lead or the owner. False while loading.
    const canManage = teamMembersQuery.data?.canManageTeam ?? false;

    // iOS takes SF Symbol names; Android's header only renders images, so a Material Symbols XML drawable.
    const addIcon = Platform.OS === "ios" ? "plus" : AddIcon;

    const handleAddMembers = () => {
        router.push({
            pathname: "/[organizationId]/teams/[teamId]/add-members",
            params: { organizationId, teamId },
        });
    };

    const handleCloseSheet = () => {
        setManagedMember(null);
    };

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen options={{ title: t("OrganizationTeamMembersPage.title") }} />

            {canManage && (
                <Stack.Toolbar placement="right">
                    <Stack.Toolbar.Button
                        icon={addIcon}
                        accessibilityLabel={t("OrganizationTeamMembersPage.addMembers")}
                        onPress={handleAddMembers}
                    />
                </Stack.Toolbar>
            )}

            <LegendListOffset
                query={teamMembersQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("OrganizationTeamMembersPage.memberOne"),
                    other: t("OrganizationTeamMembersPage.memberOther"),
                }}
                ListHeaderComponent={
                    <OrganizationTeamMembersHeader search={search} onSearchChange={setSearch} />
                }
                LoadingComponent={<OrganizationTeamMembersLoading />}
                EmptyComponent={
                    <OrganizationTeamMembersEmpty query={teamMembersQuery} search={queryInput.search} />
                }
                renderItem={({ item }) => (
                    <OrganizationTeamMemberCard
                        member={item}
                        canManage={canManage}
                        onManage={setManagedMember}
                    />
                )}
                keyExtractor={(member) => member.userId}
                recycleItems
            />

            {/* Always here, not only with canManage: an old lead loses it right after a transfer, and the sheet must still
            close normally. */}
            <OrganizationTeamMemberSheet member={managedMember} onClose={handleCloseSheet} />
        </View>
    );
}
