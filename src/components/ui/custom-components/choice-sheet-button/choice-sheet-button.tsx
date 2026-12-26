// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { BottomSheetTrigger } from "@/components/ui/custom-components/bottom-sheet-trigger/bottom-sheet-trigger";
import { ChoiceList } from "@/components/ui/custom-components/choice-list/choice-list";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { SymbolViewProps } from "expo-symbols";

type ChoiceSheetButtonProps<T> = {
    icon: SymbolViewProps["name"];
    // The sheet's title, e.g. "Sort by".
    title: string;
    options: readonly { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
    // What the button does and what is picked, e.g. "Sort by: Newest".
    accessibilityLabel: string;
    // On the button when the picked option isn't in the list (anymore).
    fallbackLabel?: string;
};

// A small round button above a list that shows the picked option (a sort, a filter) and opens a sheet to pick another.
// Picking one closes the sheet.
export function ChoiceSheetButton<T>({
    icon,
    title,
    options,
    value,
    onChange,
    accessibilityLabel,
    fallbackLabel = "",
}: ChoiceSheetButtonProps<T>) {
    const theme = THEME[useColorScheme()];

    const selectedLabel = options.find((option) => option.value === value)?.label ?? fallbackLabel;

    return (
        <BottomSheetTrigger
            trigger={
                <>
                    <SymbolView name={icon} size={14} tintColor={theme.foreground} />
                    <Text className="shrink" numberOfLines={1}>
                        {selectedLabel}
                    </Text>
                </>
            }
            triggerSize="sm"
            triggerClassName="max-w-full rounded-full"
            triggerAccessibilityLabel={accessibilityLabel}
        >
            {(close) => (
                <ChoiceList
                    title={title}
                    options={options}
                    value={value}
                    onChange={(nextValue) => {
                        onChange(nextValue);
                        close();
                    }}
                />
            )}
        </BottomSheetTrigger>
    );
}
