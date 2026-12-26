// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { FormSelect } from "@/components/ui/custom-components/form/form-select";
import { DateRangePickerArrowButton } from "@/components/ui/custom-components/date-range-picker/date-range-picker-arrow-button";

// UTILS
import { parseIsoDay } from "@/utils/parseIsoDay";
import { toIsoDay } from "@/utils/toIsoDay";

const MONTH_INDEXES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
// How many years back can be picked. The arrows go further.
const OFFERED_YEARS = 12;

type DateRangePickerMonthSwitcherProps = {
    // The first day of the month that is showing.
    shownMonth: string;
    // Called with the first day of another month. In the current year that may be after today, so the parent limits it.
    onShownMonthChange: (shownMonth: string) => void;
    today: string;
};

// Above the days: the month and the year that are showing, each a select box that opens its options in a sheet, between
// arrows for the month before and after. Only up to the current month: the days after today can't be picked.
export function DateRangePickerMonthSwitcher({
    shownMonth,
    onShownMonthChange,
    today,
}: DateRangePickerMonthSwitcherProps) {
    const { t, i18n } = useTranslation();

    const shownDate = parseIsoDay(shownMonth);
    const shownYear = shownDate.getFullYear();
    const currentYear = parseIsoDay(today).getFullYear();
    const shownYearLabel = String(shownYear);
    const isCurrentMonth = shownMonth.slice(0, 7) === today.slice(0, 7);

    const monthFormat = new Intl.DateTimeFormat(i18n.language, { month: "long" });
    const monthOptions = MONTH_INDEXES.map((monthIndex) => new Date(shownYear, monthIndex, 1))
        .map((monthDate) => ({ value: toIsoDay(monthDate), label: monthFormat.format(monthDate) }))
        .filter((monthOption) => monthOption.value <= today);

    // Newest first. Reaches back to the year showing, if the arrows went further.
    const yearCount = Math.max(OFFERED_YEARS, currentYear - shownYear + 1);
    const yearOptions = Array.from({ length: yearCount }, (_, yearsAgo) => {
        const yearLabel = String(currentYear - yearsAgo);

        return { value: yearLabel, label: yearLabel };
    });

    const handleYearChange = (year: string) => {
        onShownMonthChange(toIsoDay(new Date(Number(year), shownDate.getMonth(), 1)));
    };

    const handlePreviousMonth = () => {
        onShownMonthChange(toIsoDay(new Date(shownYear, shownDate.getMonth() - 1, 1)));
    };

    const handleNextMonth = () => {
        onShownMonthChange(toIsoDay(new Date(shownYear, shownDate.getMonth() + 1, 1)));
    };

    return (
        <View className="flex-row items-center gap-2">
            <DateRangePickerArrowButton
                icon={{ ios: "chevron.left", android: "chevron_left" }}
                accessibilityLabel={t("CustomComponents.DateRangePickerMonthSwitcher.previousMonth")}
                onPress={handlePreviousMonth}
            />

            <View className="flex-[3]">
                <FormSelect
                    label={t("CustomComponents.DateRangePickerMonthSwitcher.month")}
                    isLabelHidden
                    options={monthOptions}
                    value={shownMonth}
                    onChange={onShownMonthChange}
                />
            </View>

            <View className="flex-[2]">
                <FormSelect
                    label={t("CustomComponents.DateRangePickerMonthSwitcher.year")}
                    isLabelHidden
                    options={yearOptions}
                    value={shownYearLabel}
                    onChange={handleYearChange}
                />
            </View>

            <DateRangePickerArrowButton
                icon={{ ios: "chevron.right", android: "chevron_right" }}
                accessibilityLabel={t("CustomComponents.DateRangePickerMonthSwitcher.nextMonth")}
                disabled={isCurrentMonth}
                onPress={handleNextMonth}
            />
        </View>
    );
}
