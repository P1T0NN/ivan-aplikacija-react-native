// LIBRARIES
import { useTranslation } from "react-i18next";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { formatMoney } from "@/utils/formatMoney";

// TYPES
import type { LeaderboardMetric } from "@/features/leaderboards/types/leaderboardsTypes";

// A function that turns a score into text, by what the leaderboard ranks by: "$1,250.00" or "8 sales".
export function useFormatLeaderboardScore(metric: LeaderboardMetric) {
    const { t, i18n } = useTranslation();

    const { currency } = useCurrentOrganization();

    return (score: number) =>
        metric === "money"
            ? formatMoney(score, currency, i18n.language)
            : t("LeaderboardsData.saleCount", { count: score });
}
