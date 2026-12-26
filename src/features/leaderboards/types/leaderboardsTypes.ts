// TYPES
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";
import type { OrganizationCurrency, OrganizationTimeZone } from "@/features/organizations/types/organizationsTypes";

// What a leaderboard ranks by (Rust's LeaderboardMetric): what the sales of a member or team add up to, or how many there are.
export type LeaderboardMetric = "money" | "sales";

// The prize for one finishing place, as plain text (Rust's LeaderboardReward), e.g. "100 EUR bonus" for place 1.
export type LeaderboardReward = {
    place: number;
    prize: string;
};

// A leaderboard and the month being shown: a team's, which ranks its members (Rust's TeamLeaderboard), or the
// organization's, which ranks its teams (OrganizationLeaderboard). Months are their first day: "2026-12-01".
export type Leaderboard = {
    id: string;
    name: string;
    // The one thing it ranks by, and its prize goes by. Picked on "Edit leaderboard".
    metric: LeaderboardMetric;
    // Its prizes as they are now, so only right for the current month. Empty when it has none.
    rewards: LeaderboardReward[];
    // The organization's: amounts are in it, and months start and end in this time zone.
    currency: OrganizationCurrency;
    timeZone: OrganizationTimeZone;
    month: string;
    // The months that can be picked: from the one the team or organization was created in to the current one.
    firstMonth: string;
    currentMonth: string;
    // The exact moment the shown month ends.
    monthEnd: string;
};

// One member's place on a team's leaderboard in one month (Rust's LeaderboardStanding).
export type LeaderboardStanding = {
    userId: string;
    name: string;
    // Profile picture URL, null when they have none (initials are shown instead).
    image: string | null;
    // Members with the same score share a rank, and the next one is skipped: 1, 1, 3.
    rank: number;
    // The number they're ranked by, from the leaderboard's `metric`: what their sales add up to, in cents (show it with
    // formatMoney), or how many there are.
    score: number;
    isYou: boolean;
};

// One team's place on the organization's leaderboard in one month (Rust's TeamStanding).
export type TeamStanding = {
    teamId: string;
    name: string;
    // Like a member's, but of every sale recorded for the team.
    rank: number;
    score: number;
    // The signed-in user is in this team.
    isYourTeam: boolean;
    // The signed-in user may open the team's page: they're in it, or have view_all_teams (the owner always does).
    canOpen: boolean;
};

// Whoever a leaderboard ranks, in the one shape the app shows both kinds in (toMemberContender, toTeamContender).
export type LeaderboardContender = {
    // The user's or the team's.
    id: string;
    name: string;
    rank: number;
    score: number;
    // The signed-in user, or a team they're in.
    isYours: boolean;
} & (
    | { type: "member"; image: string | null }
    | { type: "team"; canOpen: boolean }
);

export type LeaderboardContenderType = LeaderboardContender["type"];

// Who won a finished month (Rust's LeaderboardWinner). The name, prize and score are from when it was won, so they can
// differ from the ranking.
export type LeaderboardWinner = {
    id: string;
    // null when they deleted their account since.
    userId: string | null;
    name: string;
    image: string | null;
    // On the organization's leaderboard: the team that won. The user is its lead then, who got the prize. null on a team's.
    teamName: string | null;
    place: number;
    // null when the leaderboard had no prize that month.
    prize: string | null;
    // What the leaderboard ranked by then, and so what `score` is: money in cents, or a number of sales.
    metric: LeaderboardMetric;
    score: number;
    isYou: boolean;
};

// The body of GET /organizations/{organizationId}/teams/{teamId}/leaderboard?page=N. fetchTeamLeaderboardQuery turns it
// into a LeaderboardPageResult.
export type FetchTeamLeaderboardResponse = {
    leaderboard: Leaderboard;
    // One page of the team's members, best first.
    standings: LeaderboardStanding[];
    // The signed-in user's own place, whichever page is shown. null when they aren't in the team.
    you: LeaderboardStanding | null;
    // Who won the shown month, best place first; several when tied. Empty for the current month, or if nobody won.
    winners: LeaderboardWinner[];
    // The signed-in user is the team's lead or the organization's owner, so they may edit the leaderboard.
    canEditLeaderboard: boolean;
    // Everyone in the team, across all pages.
    total: number;
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
};

// The body of GET /organizations/{organizationId}/leaderboard?page=N. fetchOrganizationLeaderboardQuery turns it into a
// LeaderboardPageResult.
export type FetchOrganizationLeaderboardResponse = {
    leaderboard: Leaderboard;
    // One page of the organization's teams, best first.
    standings: TeamStanding[];
    // The places of the teams the signed-in user is in, whichever page is shown. Empty when they're in none.
    yourTeams: TeamStanding[];
    // Who won the shown month: `teamName` is the team, `name` its lead.
    winners: LeaderboardWinner[];
    // The signed-in user is the organization's owner.
    canEditLeaderboard: boolean;
    // Every team, across all pages.
    total: number;
    pageSize: number;
    // null on the last page.
    nextPage: number | null;
};

// One page of either leaderboard, in the shape LegendListOffset expects, plus what is the same on every page.
export type LeaderboardPageResult = OffsetPaginatedResult<LeaderboardContender> & {
    leaderboard: Leaderboard;
    // The signed-in user's own place, or those of their teams, whichever page is shown. Empty when they have none.
    yourContenders: LeaderboardContender[];
    winners: LeaderboardWinner[];
    canEditLeaderboard: boolean;
};

// One row of the leaderboard's list: the podium with the best three, or one member or team.
export type LeaderboardRow =
    | { type: "podium"; contenders: LeaderboardContender[] }
    | { type: "contender"; contender: LeaderboardContender };

// A LeaderboardPageResult as the list shows it (toLeaderboardRowsPage).
export type LeaderboardRowsPageResult = Omit<LeaderboardPageResult, "items"> & {
    items: LeaderboardRow[];
};

// One prize the signed-in user won and hasn't seen yet (Rust's UnseenAward). Everything in it is as it was when it was won.
export type LeaderboardAward = {
    id: string;
    organizationName: string;
    leaderboardName: string;
    // The month it was won in, as its first day: "2026-12-01".
    month: string;
    // The team that won it on the organization's leaderboard, led by the user. null when they won it themselves.
    teamName: string | null;
    // The finishing place. Only 1 for now (LEADERBOARD_PRIZE_PLACE).
    place: number;
    // null when the leaderboard had no prize that month.
    prize: string | null;
    metric: LeaderboardMetric;
    // From `metric`: money in cents, or a number of sales.
    score: number;
    // The organization's.
    currency: OrganizationCurrency;
};

// The body of GET /me/leaderboard-awards/unseen: at most 10 prizes, oldest first.
export type FetchMyUnseenAwardsResponse = {
    awards: LeaderboardAward[];
};

// Which month to show. null leaves it to Rust: the current one.
export type LeaderboardFilters = {
    month: string | null;
};

// What fetchTeamLeaderboardQuery and fetchOrganizationLeaderboardQuery send.
export type FetchLeaderboardInput = {
    page: number;
    filters: LeaderboardFilters;
};
