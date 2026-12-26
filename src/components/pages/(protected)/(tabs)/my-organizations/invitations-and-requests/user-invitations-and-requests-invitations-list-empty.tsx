// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type UserInvitationsAndRequestsInvitationsListEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
};

// The Invitations tab with nothing in it: the error with a retry if the request failed, otherwise a line saying what
// shows up here.
export function UserInvitationsAndRequestsInvitationsListEmpty({
    query,
}: UserInvitationsAndRequestsInvitationsListEmptyProps) {
    const { t } = useTranslation();

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    return (
        <EmptyState
            icon={{ ios: "envelope.open", android: "drafts" }}
            title={t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationsListEmpty.title")}
            description={t("MyOrganizationsInvitationsAndRequestsPage.UserInvitationsAndRequestsInvitationsListEmpty.description")}
        />
    );
}
