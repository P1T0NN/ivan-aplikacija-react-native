// TYPES
import type {
    FetchLeaderboardInput,
    LeaderboardFilters,
    LeaderboardMetric,
} from "@/features/leaderboards/types/leaderboardsTypes";

// What a leaderboard can rank by, in the order they're offered. Labels are translation keys: the component translates them.
export const LEADERBOARD_METRIC_OPTIONS = [
    { value: "money", label: "LeaderboardsData.money" },
    { value: "sales", label: "LeaderboardsData.sales" },
] as const satisfies readonly {
    value: LeaderboardMetric;
    label: `LeaderboardsData.${string}`;
}[];

// What both leaderboards open with: the current month.
export const DEFAULT_LEADERBOARD_FILTERS: LeaderboardFilters = { month: null };

// Exactly what a leaderboard's page asks for when it opens, so "Edit leaderboard" opens with what's already loaded there.
export const FIRST_LEADERBOARD_PAGE: FetchLeaderboardInput = {
    page: 1,
    filters: DEFAULT_LEADERBOARD_FILTERS,
};
