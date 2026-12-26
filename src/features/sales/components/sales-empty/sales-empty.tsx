// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type SalesEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
    // A team is picked too, so the period may not be the reason.
    hasTeamFilter?: boolean;
};

// What a list of sales shows without any in it: its error with a retry if the request failed, otherwise that there are
// none in this period, and what to change.
export function SalesEmpty({ query, hasTeamFilter = false }: SalesEmptyProps) {
    const { t } = useTranslation();

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    const description = hasTeamFilter
        ? t("SalesFeature.SalesEmpty.descriptionWithTeam")
        : t("SalesFeature.SalesEmpty.description");

    return (
        <EmptyState
            icon={{ ios: "banknote", android: "payments" }}
            title={t("SalesFeature.SalesEmpty.title")}
            description={description}
        />
    );
}
