// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// UTILS
import { addIsoDays } from "@/utils/addIsoDays";
import { parseIsoDay } from "@/utils/parseIsoDay";

// Any Sunday: the weekday names are read from the 7 days after it.
const SOME_SUNDAY = "2026-12-20";
const WEEKDAY_INDEXES = [0, 1, 2, 3, 4, 5, 6];

type DateRangePickerWeekdaysProps = {
    // What the week starts with: 0 is Sunday.
    firstWeekday: number;
};

// The weekday names above the days, in the app's language.
export function DateRangePickerWeekdays({ firstWeekday }: DateRangePickerWeekdaysProps) {
    const { i18n } = useTranslation();

    const weekdayFormat = new Intl.DateTimeFormat(i18n.language, { weekday: "short" });
    const weekdayLabels = WEEKDAY_INDEXES.map((weekdayIndex) =>
        weekdayFormat.format(parseIsoDay(addIsoDays(SOME_SUNDAY, firstWeekday + weekdayIndex))),
    );

    return (
        <View className="flex-row">
            {weekdayLabels.map((weekdayLabel) => (
                // The same box as a day (DateRangePickerDay), so each name is right above its numbers.
                <View key={weekdayLabel} className="flex-1 items-center">
                    <Text variant="muted" className="w-10 text-center text-xs" numberOfLines={1}>
                        {weekdayLabel}
                    </Text>
                </View>
            ))}
        </View>
    );
}
