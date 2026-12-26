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

type FormHeaderProps = {
    icon: SymbolViewProps["name"];
    title: string;
    // What the form does, or what happens next.
    description: string;
    // A red icon, for a form that deletes something.
    destructive?: boolean;
};

// The top of a form screen: an icon in a circle, a heading and a description, centered. Put it first in
// KeyboardFormLayout, above the form.
export function FormHeader({ icon, title, description, destructive = false }: FormHeaderProps) {
    const theme = THEME[useColorScheme()];

    const iconColor = destructive ? theme.destructive : theme.foreground;

    return (
        <View className="items-center gap-3">
            <View
                className={cn(
                    "size-16 items-center justify-center rounded-full",
                    destructive ? "bg-destructive/10" : "bg-muted",
                )}
            >
                <SymbolView name={icon} size={28} tintColor={iconColor} />
            </View>

            <View className="items-center gap-1.5">
                <Text variant="h3" className="text-center">
                    {title}
                </Text>
                <Text variant="muted" className="max-w-xs text-center">
                    {description}
                </Text>
            </View>
        </View>
    );
}
