// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";
import { formatLongDate } from "@/utils/formatLongDate";
import { parseIsoDay } from "@/utils/parseIsoDay";

type DateRangePickerDayProps = {
    day: string;
    // Undefined while nothing is picked; the same day while only the first one is.
    startDay: string | undefined;
    endDay: string | undefined;
    isToday: boolean;
    disabled: boolean;
    onPress: (day: string) => void;
};

// One day in DateRangePicker: a filled circle on the first and last day, a band behind the days between them.
export function DateRangePickerDay({
    day,
    startDay,
    endDay,
    isToday,
    disabled,
    onPress,
}: DateRangePickerDayProps) {
    const { i18n } = useTranslation();

    const isStart = day === startDay;
    const isEnd = day === endDay;
    const isEdge = isStart || isEnd;
    const isInRange =
        startDay !== undefined && endDay !== undefined && day >= startDay && day <= endDay;

    const dayNumber = parseIsoDay(day).getDate();
    const accessibilityLabel = formatLongDate(parseIsoDay(day).toISOString(), i18n.language);

    const handlePress = () => {
        onPress(day);
    };

    return (
        <View
            className={cn(
                "h-10 flex-1 items-center",
                isInRange && "bg-muted",
                isStart && "rounded-l-full",
                isEnd && "rounded-r-full",
            )}
        >
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={accessibilityLabel}
                accessibilityState={{ selected: isInRange, disabled }}
                disabled={disabled}
                onPress={handlePress}
                className={cn(
                    "size-10 items-center justify-center rounded-full active:bg-accent",
                    isToday && "border border-border",
                    isEdge && "bg-primary active:bg-primary/90",
                    disabled && "opacity-30",
                )}
            >
                {/* As wide as the circle and centered in it, so the number's own width never decides where it sits. */}
                <Text className={cn("w-full text-center", isEdge && "font-semibold text-primary-foreground")}>
                    {dayNumber}
                </Text>
            </Pressable>
        </View>
    );
}
