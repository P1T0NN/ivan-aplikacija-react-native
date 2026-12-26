// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { SymbolViewProps } from "expo-symbols";

const ACCESSORY_ICONS = {
    // Opens a new screen.
    chevron: { ios: "chevron.right", android: "chevron_right" },
    // Opens a website.
    external: { ios: "arrow.up.right", android: "open_in_new" },
    // Opens a picker sheet for the row's value.
    select: { ios: "chevron.up.chevron.down", android: "unfold_more" },
} satisfies Record<string, SymbolViewProps["name"]>;

type ListRowProps = {
    label: string;
    // Small muted text under the label: what the row opens or does. Wraps, so it's never cut off.
    description?: string;
    // SF Symbol on iOS (developer.apple.com/sf-symbols), Material Symbol on Android (fonts.google.com/icons).
    icon: SymbolViewProps["name"];
    // Current value, shown muted on the right (e.g. "System", "English").
    value?: string;
    // Draws a line above the row. Every row but the first in a section.
    hasSeparator?: boolean;
    destructive?: boolean;
    // What a tap does, shown on the right. Leave it out for actions and display-only rows.
    accessory?: keyof typeof ACCESSORY_ICONS;
    // Without it the row is display-only: not tappable.
    onPress?: () => void;
};

// One line in a SectionCard: icon, label, optional description and value, and an accessory saying what a tap does.
export function ListRow({
    label,
    description,
    icon,
    value,
    hasSeparator = false,
    destructive = false,
    accessory,
    onPress,
}: ListRowProps) {
    const theme = THEME[useColorScheme()];

    const iconColor = destructive ? theme.destructive : theme.foreground;

    // Next to a value, only a description makes the text side take the free space: without one, the label keeps its full
    // width and a long value (e.g. an email) is cut off.
    const isTextFlexible = !value || description !== undefined;

    const isPressable = onPress !== undefined;
    const pressableRole = accessory === "external" ? "link" : "button";
    const accessibilityRole = isPressable ? pressableRole : undefined;

    return (
        <View>
            {/* Starts under the label, like iOS. w-auto: Separator's w-full plus the margin would overflow the card. */}
            {hasSeparator && <Separator className="ml-14 w-auto" />}

            <Pressable
                accessibilityRole={accessibilityRole}
                disabled={!isPressable}
                onPress={onPress}
                className="min-h-12 flex-row items-center gap-3 px-4 py-3 active:bg-muted"
            >
                <View className="size-7 items-center justify-center">
                    <SymbolView name={icon} size={20} tintColor={iconColor} />
                </View>

                <View className={cn("gap-0.5", isTextFlexible && "flex-1")}>
                    <Text className={cn(destructive && "text-destructive")} numberOfLines={1}>
                        {label}
                    </Text>

                    {description && (
                        <Text variant="muted" className="text-xs">
                            {description}
                        </Text>
                    )}
                </View>

                {value && (
                    <Text
                        variant="muted"
                        className={cn("text-right", !isTextFlexible && "flex-1")}
                        numberOfLines={1}
                    >
                        {value}
                    </Text>
                )}

                {accessory && (
                    <SymbolView
                        name={ACCESSORY_ICONS[accessory]}
                        size={14}
                        tintColor={theme.mutedForeground}
                    />
                )}
            </Pressable>
        </View>
    );
}
