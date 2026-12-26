// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { getCalendars } from "expo-localization";

// COMPONENTS
import { DateRangePickerDay } from "@/components/ui/custom-components/date-range-picker/date-range-picker-day";
import { DateRangePickerWeekdays } from "@/components/ui/custom-components/date-range-picker/date-range-picker-weekdays";

// UTILS
import { getMonthWeeks } from "@/utils/getMonthWeeks";
import { parseIsoDay } from "@/utils/parseIsoDay";

type DateRangePickerMonthProps = {
    // The first day of the month that is showing.
    shownMonth: string;
    // Undefined while nothing is picked.
    startDay: string | undefined;
    // Undefined while only the first day is picked.
    endDay: string | undefined;
    today: string;
    // The days after it can't be tapped.
    lastAllowedDay: string;
    onPickDay: (day: string) => void;
};

// The days of one month, a row per week, under the weekday names. The week starts as set on the phone.
export function DateRangePickerMonth({
    shownMonth,
    startDay,
    endDay,
    today,
    lastAllowedDay,
    onPickDay,
}: DateRangePickerMonthProps) {
    const shownDate = parseIsoDay(shownMonth);

    // 1 is Sunday there. Null only on some browsers.
    const firstWeekday = (getCalendars()[0].firstWeekday ?? 2) - 1;
    const weeks = getMonthWeeks(shownDate.getFullYear(), shownDate.getMonth(), firstWeekday);

    return (
        <View className="gap-1">
            <DateRangePickerWeekdays firstWeekday={firstWeekday} />

            {weeks.map((week, weekIndex) => (
                <View key={weekIndex} className="flex-row">
                    {week.map((day, weekdayIndex) => {
                        // Before the first or after the last day: as wide as a day, so the others stay in their column.
                        if (day === null) {
                            return (
                                <View key={weekdayIndex} className="flex-1 items-center">
                                    <View className="size-10" />
                                </View>
                            );
                        }

                        const isDisabled = day > lastAllowedDay;
                        const isToday = day === today;

                        return (
                            <DateRangePickerDay
                                key={weekdayIndex}
                                day={day}
                                startDay={startDay}
                                endDay={endDay ?? startDay}
                                isToday={isToday}
                                disabled={isDisabled}
                                onPress={onPickDay}
                            />
                        );
                    })}
                </View>
            ))}
        </View>
    );
}
