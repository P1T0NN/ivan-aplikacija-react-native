// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type OrganizationTeamAddMembersEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
    // The search the list was loaded with.
    search: string;
};

// What the list shows without any people in it. The request failed: its error with a retry. Nobody to add: no name matches the search (says how Rust matches, so "n" not finding "Ognjen" isn't a surprise), or,
// without a search, everyone in the organization is already in the team.
export function OrganizationTeamAddMembersEmpty({
    query,
    search,
}: OrganizationTeamAddMembersEmptyProps) {
    const { t } = useTranslation();

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    const trimmedSearch = search.trim();
    const isSearching = trimmedSearch !== "";

    const icon = isSearching
        ? ({ ios: "magnifyingglass", android: "search" } as const)
        : ({ ios: "checkmark", android: "check" } as const);
    const title = isSearching
        ? t("OrganizationTeamAddMembersPage.OrganizationTeamAddMembersEmpty.noResultsTitle")
        : t("OrganizationTeamAddMembersPage.OrganizationTeamAddMembersEmpty.everyoneAddedTitle");
    const description = isSearching
        ? t("OrganizationTeamAddMembersPage.OrganizationTeamAddMembersEmpty.noResultsDescription", {
              search: trimmedSearch,
          })
        : t("OrganizationTeamAddMembersPage.OrganizationTeamAddMembersEmpty.everyoneAddedDescription");

    return (
        <EmptyState
            icon={icon}
            title={title}
            description={description}
        />
    );
}
