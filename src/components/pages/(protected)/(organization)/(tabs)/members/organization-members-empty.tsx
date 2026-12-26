// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type OrganizationMembersEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
    // The search the list was loaded with.
    search: string;
};

// Shown when the list has no members: its error with a retry if the request failed, otherwise that nobody matches the
// search (without one there's always at least the owner). Says how Rust matches (name or email starting with it), so "n" not
// finding "Ognjen" isn't a surprise.
export function OrganizationMembersEmpty({ query, search }: OrganizationMembersEmptyProps) {
    const { t } = useTranslation();

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    const trimmedSearch = search.trim();

    return (
        <EmptyState
            icon={{ ios: "magnifyingglass", android: "search" }}
            title={t("OrganizationMembersPage.OrganizationMembersEmpty.title")}
            description={t("OrganizationMembersPage.OrganizationMembersEmpty.description", { search: trimmedSearch })}
        />
    );
}
