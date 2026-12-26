// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { Keyboard, Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { ChoiceList } from "@/components/ui/custom-components/choice-list/choice-list";
import { ControlledBottomSheet } from "@/components/ui/custom-components/controlled-bottom-sheet/controlled-bottom-sheet";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";

type FormSelectProps<T extends string> = {
    // Above the field, and the title of its sheet.
    label: string;
    // Only the box, where it's clear what it is (e.g. a month above a calendar). Screen readers still read the label.
    isLabelHidden?: boolean;
    options: readonly { value: T; label: string }[];
    // Undefined: nothing picked yet, so the placeholder shows.
    value: T | undefined;
    onChange: (value: T) => void;
    placeholder?: string;
    // Pass mutation.fieldErrors.<field>; undefined hides it.
    error?: string | null;
    disabled?: boolean;
};

// A form field for picking one option, looking like FormInput: label, the picked option, error. A tap opens the options
// in a sheet (ChoiceList), and picking one closes it.
export function FormSelect<T extends string>({
    label,
    isLabelHidden = false,
    options,
    value,
    onChange,
    placeholder,
    error,
    disabled = false,
}: FormSelectProps<T>) {
    const theme = THEME[useColorScheme()];

    const [isOpen, setIsOpen] = useState(false);

    const isInvalid = Boolean(error);
    const selectedLabel = options.find((option) => option.value === value)?.label;
    const shownLabel = selectedLabel ?? placeholder;

    const handleOpen = () => {
        // Another field may still have the keyboard open, which would cover the sheet.
        Keyboard.dismiss();
        setIsOpen(true);
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleChange = (nextValue: T | undefined) => {
        if (nextValue !== undefined) onChange(nextValue);
        setIsOpen(false);
    };

    return (
        <View className="gap-2">
            {!isLabelHidden && (
                <Label
                    className={cn(isInvalid && "text-destructive")}
                    onPress={handleOpen}
                    disabled={disabled}
                >
                    {label}
                </Label>
            )}

            <Pressable
                accessibilityRole="button"
                accessibilityLabel={label}
                accessibilityValue={{ text: shownLabel }}
                accessibilityState={{ disabled }}
                disabled={disabled}
                onPress={handleOpen}
                className={cn(
                    "h-11 flex-row items-center justify-between gap-3 rounded-md border border-input bg-background px-3 active:opacity-70 dark:bg-input/30",
                    isInvalid && "border-destructive",
                    disabled && "opacity-50",
                )}
            >
                <Text
                    className={cn("flex-1", selectedLabel === undefined && "text-muted-foreground")}
                    numberOfLines={1}
                >
                    {shownLabel}
                </Text>

                <SymbolView
                    name={{ ios: "chevron.up.chevron.down", android: "unfold_more" }}
                    size={14}
                    tintColor={theme.mutedForeground}
                />
            </Pressable>

            <ErrorMessage message={error} />

            <ControlledBottomSheet isOpen={isOpen} onClose={handleClose}>
                <ChoiceList<T | undefined>
                    title={label}
                    options={options}
                    value={value}
                    onChange={handleChange}
                />
            </ControlledBottomSheet>
        </View>
    );
}
