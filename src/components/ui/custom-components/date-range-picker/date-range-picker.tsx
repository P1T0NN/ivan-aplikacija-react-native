// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { DateRangePickerHeader } from "@/components/ui/custom-components/date-range-picker/date-range-picker-header";
import { DateRangePickerMonth } from "@/components/ui/custom-components/date-range-picker/date-range-picker-month";
import { DateRangePickerMonthSwitcher } from "@/components/ui/custom-components/date-range-picker/date-range-picker-month-switcher";

// UTILS
import { addIsoDays } from "@/utils/addIsoDays";
import { toIsoDay } from "@/utils/toIsoDay";

// TYPES
import type { DayRange } from "@/components/ui/custom-components/date-range-picker/dateRangePickerTypes";

type DateRangePickerProps = {
    title: string;
    // What it starts with. Undefined: nothing picked yet, on the current month.
    initialRange?: DayRange;
    // The longest period allowed, the first and last day included.
    maxDays: number;
    onApply: (range: DayRange) => void;
};

// Sheet content for picking a period in the past: tap the first day, tap the last, Apply. Never a period that isn't
// allowed: days after today can't be tapped, and once the first day is picked, neither can the ones that would make it
// longer than maxDays. Tapping an earlier day, or any day when both are picked, starts again from that day.
// The month and the year above the days are select boxes, to jump to another one.
// SYSTEM DESIGN: our own calendar, because iOS has no native one for a period (only Android does). It costs this folder
// to maintain, and is the same on both.
export function DateRangePicker({ title, initialRange, maxDays, onApply }: DateRangePickerProps) {
    const { t } = useTranslation();

    const [today] = useState(() => toIsoDay(new Date()));
    const [startDay, setStartDay] = useState(initialRange?.startDay);
    // Undefined while only the first day is picked.
    const [endDay, setEndDay] = useState(initialRange?.endDay);
    // The first day of the month that is showing.
    const [shownMonth, setShownMonth] = useState(() => `${(initialRange?.endDay ?? today).slice(0, 7)}-01`);

    const isPickingEnd = startDay !== undefined && endDay === undefined;
    const lastDayWithinLimit = isPickingEnd ? addIsoDays(startDay, maxDays - 1) : today;
    const lastAllowedDay = lastDayWithinLimit < today ? lastDayWithinLimit : today;

    const hasNothingPicked = startDay === undefined;

    // Never past the current month, e.g. from December last year to this year: it stops there.
    const handleShowMonth = (month: string) => {
        const currentMonth = `${today.slice(0, 7)}-01`;

        setShownMonth(month > currentMonth ? currentMonth : month);
    };

    const handlePickDay = (day: string) => {
        if (isPickingEnd && day >= startDay) {
            setEndDay(day);
            return;
        }

        setStartDay(day);
        setEndDay(undefined);
    };

    const handleClear = () => {
        setStartDay(undefined);
        setEndDay(undefined);
    };

    const handleApply = () => {
        // Only the first day picked: a period of that one day.
        if (startDay !== undefined) onApply({ startDay, endDay: endDay ?? startDay });
    };

    return (
        <View className="gap-4">
            <DateRangePickerHeader
                title={title}
                startDay={startDay}
                endDay={endDay}
                maxDays={maxDays}
                onClear={handleClear}
            />

            <DateRangePickerMonthSwitcher
                shownMonth={shownMonth}
                onShownMonthChange={handleShowMonth}
                today={today}
            />

            {/* A new key per month: its days are drawn from scratch, like when the calendar opens. With the days of the month
            before reused, the numbers ended up beside their column on the phone. */}
            <DateRangePickerMonth
                key={shownMonth}
                shownMonth={shownMonth}
                startDay={startDay}
                endDay={endDay}
                today={today}
                lastAllowedDay={lastAllowedDay}
                onPickDay={handlePickDay}
            />

            <Button size="lg" disabled={hasNothingPicked} onPress={handleApply}>
                <Text>{t("CustomComponents.DateRangePicker.apply")}</Text>
            </Button>
        </View>
    );
}
