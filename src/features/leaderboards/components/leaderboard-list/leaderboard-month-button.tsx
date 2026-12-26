// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ChoiceSheetButton } from "@/components/ui/custom-components/choice-sheet-button/choice-sheet-button";

// UTILS
import { formatMonthYear } from "@/utils/formatMonthYear";
import { getLeaderboardMonths } from "@/features/leaderboards/utils/getLeaderboardMonths";
import { parseIsoDay } from "@/utils/parseIsoDay";

// TYPES
import type { Leaderboard } from "@/features/leaderboards/types/leaderboardsTypes";

type LeaderboardMonthButtonProps = {
    leaderboard: Leaderboard;
    // The picked month; null while none was picked, so the one Rust chose (the current month).
    month: string | null;
    onMonthChange: (month: string) => void;
};

// The month button on the right of the ranking's summary row: every month since the team or
// organization was created, newest first.
export function LeaderboardMonthButton({
    leaderboard,
    month,
    onMonthChange,
}: LeaderboardMonthButtonProps) {
    const { t, i18n } = useTranslation();

    const shownMonth = month ?? leaderboard.currentMonth;
    // parseIsoDay first: "2026-12-01" on its own is still November in America.
    const monthOptions = getLeaderboardMonths(leaderboard.firstMonth, leaderboard.currentMonth).map(
        (monthOption) => ({
            value: monthOption,
            label: formatMonthYear(parseIsoDay(monthOption).toISOString(), i18n.language),
        }),
    );
    const shownMonthLabel = monthOptions.find((monthOption) => monthOption.value === shownMonth)?.label ?? "";

    return (
        <ChoiceSheetButton
            icon={{ ios: "calendar", android: "calendar_month" }}
            title={t("LeaderboardsFeature.LeaderboardMonthButton.title")}
            options={monthOptions}
            value={shownMonth}
            onChange={onMonthChange}
            accessibilityLabel={t("LeaderboardsFeature.LeaderboardMonthButton.showMonth", {
                month: shownMonthLabel,
            })}
        />
    );
}
