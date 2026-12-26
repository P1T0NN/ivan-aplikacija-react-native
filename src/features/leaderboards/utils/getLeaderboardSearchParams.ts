// TYPES
import type { FetchLeaderboardInput } from "@/features/leaderboards/types/leaderboardsTypes";

// The query string of both leaderboards. Without a month Rust picks the current one.
export function getLeaderboardSearchParams({ page, filters }: FetchLeaderboardInput) {
    const searchParams = new URLSearchParams({ page: String(page) });

    if (filters.month !== null) searchParams.set("month", filters.month);

    return searchParams;
}
