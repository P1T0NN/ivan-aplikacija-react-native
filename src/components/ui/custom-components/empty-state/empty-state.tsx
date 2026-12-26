// REACT NATIVE IMPORTS
import { View } from "react-native";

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
import type { ReactNode } from "react";

type EmptyStateProps = {
    icon: SymbolViewProps["name"];
    title: string;
    description: string;
    // e.g. "pt-24" when it's the whole screen instead of a list's content.
    className?: string;
    // What the user can do about it: one or more Buttons.
    children?: ReactNode;
};

// Says that there is nothing to show, and why: an empty list, a search without results, something that's gone, no
// permission. An icon in a gray circle, a title, a description, and optional buttons. For a failed request, use
// ErrorComponent.
export function EmptyState({ icon, title, description, className, children }: EmptyStateProps) {
    const theme = THEME[useColorScheme()];

    return (
        <View className={cn("items-center gap-6 px-8 pt-16", className)}>
            <View className="size-20 items-center justify-center rounded-full bg-muted">
                <SymbolView name={icon} size={34} tintColor={theme.mutedForeground} />
            </View>

            <View className="max-w-xs items-center gap-1.5">
                <Text className="text-center text-lg font-semibold">{title}</Text>
                <Text variant="muted" className="text-center">
                    {description}
                </Text>
            </View>

            {children}
        </View>
    );
}
