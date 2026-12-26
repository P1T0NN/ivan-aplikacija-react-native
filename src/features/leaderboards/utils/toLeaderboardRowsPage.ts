// CONFIG
import { LEADERBOARD_PODIUM_PLACES } from "@/features/leaderboards/config";

// TYPES
import type {
    LeaderboardPageResult,
    LeaderboardRow,
    LeaderboardRowsPageResult,
} from "@/features/leaderboards/types/leaderboardsTypes";

// One page of the ranking as rows for the list, as a query's `select`: page 1 starts with the podium, and whoever is on it
// isn't repeated under it. Only someone with sales gets on it, so at the start of a month it's empty. Without anyone to
// rank (an organization without teams) there is no podium either, so the list shows its empty state.
export function toLeaderboardRowsPage(result: LeaderboardPageResult): LeaderboardRowsPageResult {
    const hasPodium = result.page === 1 && result.items.length > 0;
    const podiumContenders = hasPodium
        ? result.items.slice(0, LEADERBOARD_PODIUM_PLACES).filter((contender) => contender.score > 0)
        : [];

    const items: LeaderboardRow[] = result.items
        .slice(podiumContenders.length)
        .map((contender) => ({ type: "contender", contender }));

    if (hasPodium) items.unshift({ type: "podium", contenders: podiumContenders });

    return { ...result, items };
}
