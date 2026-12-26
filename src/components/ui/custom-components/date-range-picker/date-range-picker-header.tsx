// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// UTILS
import { formatIsoDayRange } from "@/utils/formatIsoDayRange";
import { getIsoDayCount } from "@/utils/getIsoDayCount";

type DateRangePickerHeaderProps = {
    title: string;
    // Undefined while nothing is picked.
    startDay: string | undefined;
    // Undefined while only the first day is picked.
    endDay: string | undefined;
    maxDays: number;
    onClear: () => void;
};

// Top of DateRangePicker: the title, with "Clear" next to it (disabled while nothing is picked), and under it
// what is picked and what to do next.
export function DateRangePickerHeader({
    title,
    startDay,
    endDay,
    maxDays,
    onClear,
}: DateRangePickerHeaderProps) {
    const { t, i18n } = useTranslation();

    const hasNothingPicked = startDay === undefined;

    let hintLabel = t("CustomComponents.DateRangePickerHeader.pickFirstDay");

    if (startDay !== undefined) {
        const rangeLabel = formatIsoDayRange(startDay, endDay ?? startDay, i18n.language);
        const dayCount = getIsoDayCount(startDay, endDay ?? startDay);

        if (endDay === undefined) hintLabel = t("CustomComponents.DateRangePickerHeader.pickLastDay", { day: rangeLabel, maxDays });
        else if (dayCount === 1) hintLabel = t("CustomComponents.DateRangePickerHeader.oneDayPicked", { day: rangeLabel });
        else hintLabel = t("CustomComponents.DateRangePickerHeader.daysPicked", { range: rangeLabel, dayCount });
    }

    return (
        <View className="gap-1">
            <View className="flex-row items-center justify-between gap-3">
                <Text variant="large" className="shrink">
                    {title}
                </Text>

                <Button variant="outline" size="sm" disabled={hasNothingPicked} onPress={onClear}>
                    <Text>{t("CustomComponents.DateRangePickerHeader.clear")}</Text>
                </Button>
            </View>
            
            {/* Room for two lines, so the calendar doesn't move when the text changes. */}
            <Text variant="muted" className="min-h-10" accessibilityLiveRegion="polite">
                {hintLabel}
            </Text>
        </View>
    );
}
