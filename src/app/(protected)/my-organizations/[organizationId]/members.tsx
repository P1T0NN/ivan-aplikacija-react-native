// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { LegendListOffset } from "@/components/ui/custom-components/legend-list-offset/legend-list-offset";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { MyOrganizationMemberCard } from "@/components/pages/(protected)/my-organization-members/my-organization-member-card";
import { MyOrganizationMembersHeader } from "@/components/pages/(protected)/my-organization-members/my-organization-members-header";
import { MyOrganizationMembersLoading } from "@/components/pages/(protected)/my-organization-members/loading/my-organization-members-loading";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";
import { MyOrganizationMembersNoResults } from "@/components/pages/(protected)/my-organization-members/my-organization-members-no-results";
import { MyOrganizationMembersSort } from "@/components/pages/(protected)/my-organization-members/my-organization-members-sort";

// DATA
import { DEFAULT_ORGANIZATION_MEMBERS_SORT } from "@/features/organizations/data/organizationMembersSortOptionsData";

// HOOKS
import { useCurrentOrganizationId } from "@/features/organizations/hooks/useCurrentOrganizationId";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { usePagination } from "@/features/pagination/hooks/usePagination";

// QUERIES
import { fetchOrganizationMembersQuery } from "@/features/organizations/queries/fetchOrganizationMembersQuery";
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// TYPES
import type { OrganizationMembersSort } from "@/features/organizations/types/organizationsTypes";

// The organization's Members tab: everyone in it, one page at a time, with a search (name or email starting with
// it) and a sort (name, newest, oldest, role). Rust does both; the app only sends them. A card when join requests or
// invitations are waiting (Rust sends whether they are). The "+" to invite someone is in the native header (layout).
// Rust answers 403 to a role without view_members. The organization query (already loaded by the layout, so no
// extra request) says whether the user has it, so this screen never asks Rust when it would be refused.
export default function MyOrganizationMembersPage() {
    const { t } = useTranslation();

    // From the layout, not the URL: switching tabs carries no params (useCurrentOrganizationId).
    const organizationId = useCurrentOrganizationId();
    const { data: session } = authClient.useSession();

    // Search, sort and page together: a new search or sort goes back to page 1. No filters on this list.
    const pagination = usePagination<Record<string, never>, OrganizationMembersSort>(
        {},
        DEFAULT_ORGANIZATION_MEMBERS_SORT,
    );
    // The field shows every keystroke; Rust is only asked once typing pauses.
    const debouncedSearch = useDebouncedValue(pagination.search);
    const membersQueryInput = {
        page: pagination.page,
        search: debouncedSearch,
        sort: pagination.sort,
    };

    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });
    const organization = organizationQuery.data;

    const canViewMembers =
        organization !== undefined && hasOrganizationPermission(organization, "view_members");

    const membersQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationMembersPage(organizationId, membersQueryInput),
        queryFn: () => fetchOrganizationMembersQuery(organizationId, membersQueryInput),
        placeholderData: keepPreviousData,
        // Not before the organization says the user may see members: Rust would only answer 403.
        enabled: canViewMembers,
    });

    const currentUserId = session?.user.id;
    const isNotAllowed = organization !== undefined && !canViewMembers;

    // False while loading, so the card only appears once Rust has said something is waiting. The same on every page
    // and search, so the card doesn't flicker while the next page loads (keepPreviousData).
    const hasPendingJoinRequests = membersQuery.data?.hasPendingJoinRequests ?? false;
    const hasPendingInvitations = membersQuery.data?.hasPendingInvitations ?? false;

    // Every organization has at least its owner, so an empty page means the search matched no one, or the request
    // failed.
    const emptyComponent = membersQuery.isError ? (
        <ErrorComponent query={membersQuery} className="pt-16" />
    ) : (
        <MyOrganizationMembersNoResults search={debouncedSearch.trim()} />
    );

    // The whole screen is the problem, so it replaces the list. The layout already hides this tab from roles without
    // view_members; this is the safety net if the screen is reached anyway (e.g. the role changed while it was open).
    if (organizationQuery.isError || isNotAllowed) {
        return (
            <OrganizationErrorOrNoPermission
                organizationQuery={organizationQuery}
                header={<MyOrganizationMembersHeader organizationName={organization?.name} />}
                noPermissionTitle={t("MyOrganizationMembersPage.noPermissionTitle")}
                noPermissionDescription={t("MyOrganizationMembersPage.noPermissionDescription")}
            />
        );
    }

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1">
            <LegendListOffset
                query={membersQuery}
                page={pagination.page}
                onPageChange={pagination.setPage}
                itemLabel={{
                    one: t("MyOrganizationMembersPage.memberOne"),
                    other: t("MyOrganizationMembersPage.memberOther"),
                }}
                ListHeaderComponent={
                    <MyOrganizationMembersHeader
                        organizationName={organization?.name}
                        search={pagination.search}
                        onSearchChange={pagination.setSearch}
                        hasPendingJoinRequests={hasPendingJoinRequests}
                        hasPendingInvitations={hasPendingInvitations}
                    />
                }
                summaryAction={
                    <MyOrganizationMembersSort
                        sort={pagination.sort}
                        onSortChange={pagination.setSort}
                    />
                }
                LoadingComponent={<MyOrganizationMembersLoading />}
                EmptyComponent={emptyComponent}
                renderItem={({ item }) => (
                    <MyOrganizationMemberCard
                        member={item}
                        isCurrentUser={item.userId === currentUserId}
                    />
                )}
                keyExtractor={(member) => member.userId}
                recycleItems
            />
        </View>
    );
}
