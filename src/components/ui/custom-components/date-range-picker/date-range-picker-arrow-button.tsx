// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Button } from "@/components/ui/button";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { SymbolViewProps } from "expo-symbols";

type DateRangePickerArrowButtonProps = {
    icon: SymbolViewProps["name"];
    // e.g. "Previous month": the button only shows an arrow.
    accessibilityLabel: string;
    disabled?: boolean;
    onPress: () => void;
};

// One arrow of DateRangePickerMonthSwitcher.
export function DateRangePickerArrowButton({
    icon,
    accessibilityLabel,
    disabled = false,
    onPress,
}: DateRangePickerArrowButtonProps) {
    const theme = THEME[useColorScheme()];

    return (
        <Button
            variant="ghost"
            size="icon"
            accessibilityLabel={accessibilityLabel}
            disabled={disabled}
            onPress={onPress}
        >
            <SymbolView name={icon} size={18} tintColor={theme.foreground} />
        </Button>
    );
}
