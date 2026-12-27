// UTILS
import { addIsoDays } from "@/utils/addIsoDays";
import { toIsoDay } from "@/utils/toIsoDay";

// TYPES
import type { Leaderboard, LeaderboardContender } from "@/features/leaderboards/types/leaderboardsTypes";
import type { OrganizationDetails, OrganizationPermission } from "@/features/organizations/types/organizationsTypes";
import type { DailySalesTotal, HomeSale, SalesTotals } from "@/features/sales/types/salesTypes";

// The made-up organization the user can play with on the app's Home, before they record anything. In the shapes Rust sends
// real ones in, so the app's real components show it. Its names are content, like a real organization's: not translated.

// Days count back from when the app started, so the example is always about now.
const NOW = new Date();
const TODAY = toIsoDay(NOW);
const CURRENT_MONTH = toIsoDay(new Date(NOW.getFullYear(), NOW.getMonth(), 1));
const NEXT_MONTH = new Date(NOW.getFullYear(), NOW.getMonth() + 1, 1);

const MINUTE_MS = 60 * 1000;

function getMinutesAgo(minutes: number) {
    return new Date(NOW.getTime() - minutes * MINUTE_MS).toISOString();
}

export const EXAMPLE_LOADED_AT = NOW.getTime();

export const EXAMPLE_ORGANIZATION: OrganizationDetails = {
    id: "example-organization",
    name: "Acme Labs",
    slug: "acme-labs",
    currency: "USD",
    timeZone: "America/New_York",
    createdAt: NOW.toISOString(),
    roleId: "example-role",
    roleName: "Member",
    isOwner: false,
    permissions: [],
};

// The amounts the user can tap, in cents.
export const EXAMPLE_SALE_AMOUNTS = [4500, 12000, 31000];

// What was sold on each of the last 30 days, in cents, today last.
const DAILY_AMOUNTS = [
    42000, 61550, 0, 0, 38900, 74200, 51000, 96500, 28750, 0, 0, 67400, 45250, 83100, 59900, 72000, 0, 12500, 54300,
    91250, 40800, 66700, 103400, 0, 0, 58250, 77900, 49500, 88600, 36450,
];

export const EXAMPLE_DAILY_TOTALS: DailySalesTotal[] = DAILY_AMOUNTS.map((totalAmount, index) => ({
    day: addIsoDays(TODAY, index + 1 - DAILY_AMOUNTS.length),
    total: totalAmount > 0 ? 2 : 0,
    totalAmount,
}));

export const EXAMPLE_SALES_TOTALS: SalesTotals & { totalItems: number } = {
    totalAmount: DAILY_AMOUNTS.reduce((sum, amount) => sum + amount, 0),
    totalItems: 47,
    previousTotal: 41,
    previousTotalAmount: 1216400,
};

export const EXAMPLE_TEAM_NAME = "City stores";

export const EXAMPLE_LATEST_SALES: HomeSale[] = [
    {
        id: "example-sale-1",
        amount: 18950,
        createdAt: getMinutesAgo(25),
        canDelete: false,
        teamName: EXAMPLE_TEAM_NAME,
        sellerId: "example-lena",
        sellerName: "Lena Fischer",
        sellerImage: null,
    },
    {
        id: "example-sale-2",
        amount: 17500,
        createdAt: getMinutesAgo(140),
        canDelete: false,
        teamName: "Online",
        sellerId: "example-marco",
        sellerName: "Marco Rossi",
        sellerImage: null,
    },
    {
        id: "example-sale-3",
        amount: 6400,
        createdAt: getMinutesAgo(1510),
        canDelete: false,
        teamName: EXAMPLE_TEAM_NAME,
        sellerId: "example-sam",
        sellerName: "Sam Carter",
        sellerImage: null,
    },
];

// The user's team, ranked by number of sales.
export const EXAMPLE_LEADERBOARD: Leaderboard = {
    id: "example-leaderboard",
    name: EXAMPLE_TEAM_NAME,
    metric: "sales",
    rewards: [{ place: 1, prize: "A day off" }],
    currency: EXAMPLE_ORGANIZATION.currency,
    timeZone: EXAMPLE_ORGANIZATION.timeZone,
    month: CURRENT_MONTH,
    firstMonth: CURRENT_MONTH,
    currentMonth: CURRENT_MONTH,
    monthEnd: NEXT_MONTH.toISOString(),
};

// The teams, ranked by money.
export const EXAMPLE_TEAMS_LEADERBOARD: Leaderboard = {
    ...EXAMPLE_LEADERBOARD,
    id: "example-teams-leaderboard",
    name: EXAMPLE_ORGANIZATION.name,
    metric: "money",
    rewards: [],
};

// How many sales the user already has: just behind the podium, so four more put them in first place.
export const EXAMPLE_YOUR_SALE_COUNT = 5;

// Everyone else in the team. Their rank is worked out together with the user's (rankContenders).
export const EXAMPLE_COLLEAGUES: LeaderboardContender[] = [
    { id: "example-lena", type: "member", name: "Lena Fischer", image: null, rank: 0, score: 8, isYours: false },
    { id: "example-sam", type: "member", name: "Sam Carter", image: null, rank: 0, score: 7, isYours: false },
    { id: "example-ana", type: "member", name: "Ana Petrov", image: null, rank: 0, score: 6, isYours: false },
    { id: "example-noah", type: "member", name: "Noah Meyer", image: null, rank: 0, score: 4, isYours: false },
];

// The teams' scores add up to EXAMPLE_SALES_TOTALS. The user's own is close behind the first.
export const EXAMPLE_TEAMS: LeaderboardContender[] = [
    { id: "team-stores", type: "team", name: EXAMPLE_TEAM_NAME, canOpen: false, rank: 0, score: 512000, isYours: true },
    { id: "team-online", type: "team", name: "Online", canOpen: false, rank: 0, score: 540000, isYours: false },
    { id: "team-airport", type: "team", name: "Airport", canOpen: false, rank: 0, score: 348200, isYours: false },
];

export type ExampleRole = {
    id: string;
    name: string;
    // A translation key: what the role is for.
    description: `HomePage.HomeRoles.${"owner" | "member" | "manager"}Description`;
    isOwner: boolean;
    permissions: OrganizationPermission[];
};

// The two roles every organization starts with, like Rust creates them, and one that somebody made.
export const EXAMPLE_ROLES: ExampleRole[] = [
    {
        id: "owner",
        name: "Owner",
        description: "HomePage.HomeRoles.ownerDescription",
        isOwner: true,
        permissions: [],
    },
    {
        id: "member",
        name: "Member",
        description: "HomePage.HomeRoles.memberDescription",
        isOwner: false,
        permissions: [],
    },
    {
        id: "manager",
        name: "Manager",
        description: "HomePage.HomeRoles.managerDescription",
        isOwner: false,
        permissions: ["view_members", "invite_members", "view_all_teams", "view_member_sales"],
    },
];

// What's already checked in the role the user can try to create.
export const EXAMPLE_NEW_ROLE_PERMISSIONS: OrganizationPermission[] = ["view_members", "view_member_sales"];
