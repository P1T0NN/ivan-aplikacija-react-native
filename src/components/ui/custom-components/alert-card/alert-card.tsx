// REACT NATIVE IMPORTS
import { Pressable, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { SymbolViewProps } from "expo-symbols";

type AlertCardProps = {
    icon: SymbolViewProps["name"];
    title: string;
    description: string;
    // The user has to do something (e.g. accept or decline): the strongest look the black-and-white theme has, an
    // inverted card with a red dot. Otherwise a calm muted card, for something that only needs waiting.
    isActionNeeded: boolean;
    // Opens the screen where it's handled.
    onPress: () => void;
    // Margins around the card.
    className?: string;
};

// A tappable card at the top of a screen that says something is waiting, and opens the screen that shows it.
export function AlertCard({
    icon,
    title,
    description,
    isActionNeeded,
    onPress,
    className,
}: AlertCardProps) {
    const theme = THEME[useColorScheme()];

    // Icons and chevron follow the card's text color: light on the inverted card, muted on the calm one.
    const iconColor = isActionNeeded ? theme.primaryForeground : theme.foreground;
    const chevronColor = isActionNeeded ? theme.primaryForeground : theme.mutedForeground;

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${title}. ${description}`}
            onPress={onPress}
            className={cn(
                "flex-row items-center gap-3 rounded-2xl p-4 active:opacity-80",
                isActionNeeded ? "bg-primary" : "border border-border bg-muted",
                className,
            )}
        >
            <View>
                <View
                    className={cn(
                        "size-11 items-center justify-center rounded-full",
                        isActionNeeded ? "bg-primary-foreground/15" : "bg-background",
                    )}
                >
                    <SymbolView name={icon} size={20} tintColor={iconColor} />
                </View>

                {/* The "needs you" dot, ringed in the card's color so it reads as a badge on the icon. */}
                {isActionNeeded && (
                    <View className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full border-2 border-primary bg-destructive" />
                )}
            </View>

            <View className="flex-1 gap-0.5">
                <Text
                    className={cn(
                        "font-semibold",
                        isActionNeeded ? "text-primary-foreground" : "text-foreground",
                    )}
                >
                    {title}
                </Text>
                <Text
                    className={cn(
                        "text-sm",
                        isActionNeeded ? "text-primary-foreground/75" : "text-muted-foreground",
                    )}
                >
                    {description}
                </Text>
            </View>

            <SymbolView
                name={{ ios: "chevron.right", android: "chevron_right" }}
                size={14}
                tintColor={chevronColor}
            />
        </Pressable>
    );
}
