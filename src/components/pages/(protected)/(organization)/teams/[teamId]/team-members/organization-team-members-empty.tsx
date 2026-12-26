// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type OrganizationTeamMembersEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
    // The search the list was loaded with.
    search: string;
};

// What the list shows without any members in it. The request failed: its error with a retry. Otherwise no name matches
// the search (says how Rust matches, so "n" not finding "Ognjen" isn't a surprise): a team always has at least its lead.
export function OrganizationTeamMembersEmpty({ query, search }: OrganizationTeamMembersEmptyProps) {
    const { t } = useTranslation();

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    return (
        <EmptyState
            icon={{ ios: "magnifyingglass", android: "search" }}
            title={t("OrganizationTeamMembersPage.OrganizationTeamMembersEmpty.noResultsTitle")}
            description={t("OrganizationTeamMembersPage.OrganizationTeamMembersEmpty.noResultsDescription", {
                search: search.trim(),
            })}
        />
    );
}
