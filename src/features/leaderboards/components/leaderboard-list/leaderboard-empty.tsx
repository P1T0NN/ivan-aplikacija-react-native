// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";
import type { LeaderboardContenderType } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardEmptyProps = {
    query: Pick<UseQueryResult, "error" | "isError" | "refetch" | "isRefetching">;
    contenderType: LeaderboardContenderType;
};

// What a ranking shows without anyone in it: its error with a retry if the request failed. Otherwise the organization has
// no teams yet, or the team no members, which shouldn't happen: it always has at least its lead.
export function LeaderboardEmpty({ query, contenderType }: LeaderboardEmptyProps) {
    const { t } = useTranslation();

    if (query.isError) return <ErrorComponent query={query} className="pt-16" />;

    const isForTeams = contenderType === "team";

    return (
        <EmptyState
            icon={{ ios: "trophy", android: "trophy" }}
            title={isForTeams ? t("LeaderboardsFeature.LeaderboardEmpty.teamTitle") : t("LeaderboardsFeature.LeaderboardEmpty.memberTitle")}
            description={
                isForTeams
                    ? t("LeaderboardsFeature.LeaderboardEmpty.teamDescription")
                    : t("LeaderboardsFeature.LeaderboardEmpty.memberDescription")
            }
        />
    );
}
