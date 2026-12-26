// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type OrganizationJoinRequestsListEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
};

// The Join requests tab with nothing in it: the error with a retry if the request failed, otherwise a line saying where
// requests come from.
export function OrganizationJoinRequestsListEmpty({ query }: OrganizationJoinRequestsListEmptyProps) {
    const { t } = useTranslation();

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    return (
        <EmptyState
            icon={{ ios: "person.badge.plus", android: "person_add" }}
            title={t("OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestsListEmpty.title")}
            description={t("OrganizationMembersJoinRequestsAndInvitationsPage.OrganizationJoinRequestsListEmpty.description")}
        />
    );
}
