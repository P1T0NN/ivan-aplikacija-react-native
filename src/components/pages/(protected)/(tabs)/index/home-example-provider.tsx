// REACT IMPORTS
import { createContext, use, useState } from "react";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";

// HOOKS
import { CurrentOrganizationContext } from "@/features/organizations/hooks/useCurrentOrganization";

// DATA
import {
    EXAMPLE_COLLEAGUES,
    EXAMPLE_DAILY_TOTALS,
    EXAMPLE_LATEST_SALES,
    EXAMPLE_ORGANIZATION,
    EXAMPLE_SALES_TOTALS,
    EXAMPLE_TEAM_NAME,
    EXAMPLE_TEAMS,
    EXAMPLE_YOUR_SALE_COUNT,
} from "@/components/pages/(protected)/(tabs)/index/homeExampleData";

// UTILS
import { rankContenders } from "@/components/pages/(protected)/(tabs)/index/rankContenders";

// TYPES
import type { ReactNode } from "react";
import type { LeaderboardContender } from "@/features/leaderboards/types/leaderboardsTypes";
import type { DailySalesTotal, HomeSale, SalesTotals } from "@/features/sales/types/salesTypes";

type HomeExample = {
    // Everything below already counts the sales the user tapped.
    totals: SalesTotals & { totalItems: number };
    dailyTotals: DailySalesTotal[];
    // Newest first.
    latestSales: HomeSale[];
    // The user's team, best first, and the user in it.
    contenders: LeaderboardContender[];
    you: LeaderboardContender;
    teams: LeaderboardContender[];
    // The last sale the user tapped; undefined before the first.
    lastSale: HomeSale | undefined;
    recordSale: (amount: number) => void;
};

const HomeExampleContext = createContext<HomeExample | null>(null);

// The example organization on the app's Home, with the sales the user recorded in it.
export function useHomeExample() {
    const homeExample = use(HomeExampleContext);

    if (homeExample === null) throw new Error("useHomeExample must be used inside HomeExampleProvider");

    return homeExample;
}

// The example organization the user plays with on the app's Home. A tapped sale is only kept here, until the app closes, and
// counts everywhere at once: the total, the chart, the latest sales and both leaderboards.
// It's also given as the open organization (useCurrentOrganization), so all of it is shown with the app's real components.
export function HomeExampleProvider({ children }: { children: ReactNode }) {
    const { t } = useTranslation();

    const { data: session } = authClient.useSession();

    // Newest first.
    const [yourSales, setYourSales] = useState<HomeSale[]>([]);

    const yourId = session?.user.id ?? "you";
    const yourImage = session?.user.image ?? null;
    // Someone who signed up on the login screen has no name yet.
    const yourName = session?.user.name || t("OrganizationsFeature.OrganizationYouIndicator.you");

    const yourAmount = yourSales.reduce((sum, sale) => sum + sale.amount, 0);
    const lastDayIndex = EXAMPLE_DAILY_TOTALS.length - 1;

    const totals = {
        ...EXAMPLE_SALES_TOTALS,
        totalAmount: EXAMPLE_SALES_TOTALS.totalAmount + yourAmount,
        totalItems: EXAMPLE_SALES_TOTALS.totalItems + yourSales.length,
    };
    const dailyTotals = EXAMPLE_DAILY_TOTALS.map((dailyTotal, index) =>
        index === lastDayIndex ? { ...dailyTotal, totalAmount: dailyTotal.totalAmount + yourAmount } : dailyTotal,
    );

    const you: LeaderboardContender = {
        id: yourId,
        type: "member",
        name: yourName,
        image: yourImage,
        rank: 0,
        score: EXAMPLE_YOUR_SALE_COUNT + yourSales.length,
        isYours: true,
    };
    const contenders = rankContenders([...EXAMPLE_COLLEAGUES, you]);
    const rankedYou = contenders.find((contender) => contender.isYours) ?? you;

    const teams = rankContenders(
        EXAMPLE_TEAMS.map((team) => (team.isYours ? { ...team, score: team.score + yourAmount } : team)),
    );

    const recordSale = (amount: number) => {
        const sale: HomeSale = {
            id: `your-sale-${yourSales.length}`,
            amount,
            createdAt: new Date().toISOString(),
            canDelete: false,
            teamName: EXAMPLE_TEAM_NAME,
            sellerId: yourId,
            sellerName: yourName,
            sellerImage: yourImage,
        };

        setYourSales([sale, ...yourSales]);
    };

    const homeExample: HomeExample = {
        totals,
        dailyTotals,
        latestSales: [...yourSales, ...EXAMPLE_LATEST_SALES],
        contenders,
        you: rankedYou,
        teams,
        lastSale: yourSales[0],
        recordSale,
    };

    return (
        <CurrentOrganizationContext value={EXAMPLE_ORGANIZATION}>
            <HomeExampleContext value={homeExample}>{children}</HomeExampleContext>
        </CurrentOrganizationContext>
    );
}
