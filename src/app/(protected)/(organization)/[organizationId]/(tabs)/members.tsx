// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { OrganizationMemberCard } from "@/components/pages/(protected)/(organization)/(tabs)/members/organization-member-card";
import { OrganizationMembersHeader } from "@/components/pages/(protected)/(organization)/(tabs)/members/organization-members-header";
import { OrganizationMembersLoading } from "@/components/pages/(protected)/(organization)/(tabs)/members/loading/organization-members-loading";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { OrganizationMembersEmpty } from "@/components/pages/(protected)/(organization)/(tabs)/members/organization-members-empty";
import { OrganizationMembersSortButton } from "@/components/pages/(protected)/(organization)/(tabs)/members/organization-members-sort-button";

// DATA
import { DEFAULT_ORGANIZATION_MEMBERS_SORT } from "@/features/organizations/data/organizationMembersSortOptionsData";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchOrganizationMembersQuery } from "@/features/organizations/queries/fetchOrganizationMembersQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// The organization's Members tab: everyone in it, one page at a time, with a search (name or email starting with
// it) and a sort (name, newest, oldest, role). Rust does both; the app only sends them. A card when join requests or
// invitations are waiting (Rust sends whether they are). The "+" to invite someone is in the native header (layout).
// Rust answers 403 to a role without view_members. The current organization says
// whether the user has it, so this screen never asks Rust when it would be refused.
export default function OrganizationMembersPage() {
    const { t } = useTranslation();

    // From context, not the URL: switching tabs carries no params (useCurrentOrganization).
    const organization = useCurrentOrganization();
    const organizationId = organization.id;

    const { page, setPage, search, setSearch, sort, setSort, queryInput } = usePagination({
        sort: DEFAULT_ORGANIZATION_MEMBERS_SORT,
    });

    const canViewMembers = hasOrganizationPermission(organization, "view_members");

    const membersQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationMembersPage(organizationId, queryInput),
        queryFn: () => fetchOrganizationMembersQuery(organizationId, queryInput),
        placeholderData: keepPreviousData,
        // Not without the permission: Rust would only answer 403.
        enabled: canViewMembers,
    });

    // False while loading, so the card only appears once Rust has said something is waiting. The same on every page
    // and search, so the card doesn't flicker while the next page loads (keepPreviousData).
    const hasPendingJoinRequests = membersQuery.data?.hasPendingJoinRequests ?? false;
    const hasPendingInvitations = membersQuery.data?.hasPendingInvitations ?? false;

    // The whole screen is the problem, so it replaces the list. The layout already hides this tab from roles without
    // view_members; this is the safety net if the screen is reached anyway (e.g. the role changed while it was open).
    if (!canViewMembers) {
        return (
            <OrganizationErrorOrNoPermission
                header={<OrganizationMembersHeader />}
                noPermissionTitle={t("OrganizationMembersPage.noPermissionTitle")}
                noPermissionDescription={t("OrganizationMembersPage.noPermissionDescription")}
            />
        );
    }

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1">
            <LegendListOffset
                query={membersQuery}
                page={page}
                onPageChange={setPage}
                itemLabel={{
                    one: t("OrganizationMembersPage.memberOne"),
                    other: t("OrganizationMembersPage.memberOther"),
                }}
                ListHeaderComponent={
                    <OrganizationMembersHeader
                        search={search}
                        onSearchChange={setSearch}
                        hasPendingJoinRequests={hasPendingJoinRequests}
                        hasPendingInvitations={hasPendingInvitations}
                    />
                }
                summaryAction={
                    <OrganizationMembersSortButton
                        sort={sort}
                        onSortChange={setSort}
                    />
                }
                LoadingComponent={<OrganizationMembersLoading />}
                EmptyComponent={<OrganizationMembersEmpty query={membersQuery} search={queryInput.search} />}
                renderItem={({ item }) => <OrganizationMemberCard member={item} />}
                keyExtractor={(member) => member.userId}
                recycleItems
            />
        </View>
    );
}
