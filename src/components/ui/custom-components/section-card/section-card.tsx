// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Text } from "@/components/ui/text";

// UTILS
import { cn } from "@/utils/cn";

// TYPES
import type { ReactNode } from "react";

type SectionCardProps = {
    title?: string;
    // Small text under the card explaining the section, like iOS Settings.
    footer?: string;
    // Extra card classes, e.g. "flex-row p-4" for a card that isn't a list of rows.
    className?: string;
    children: ReactNode;
};

// A titled group, like iOS Settings: a small uppercase title, a card of rows (often ListRow), an optional footer.
export function SectionCard({ title, footer, className, children }: SectionCardProps) {
    return (
        <View className="gap-2">
            {title && (
                <View className="min-h-6 justify-center px-1">
                    <Text variant="muted" className="text-xs font-semibold uppercase tracking-wide">
                        {title}
                    </Text>
                </View>
            )}

            <View
                className={cn(
                    "rounded-xl border border-border bg-card shadow-sm shadow-black/5",
                    className,
                )}
            >
                {children}
            </View>

            {footer && (
                <Text variant="muted" className="px-1 text-xs">
                    {footer}
                </Text>
            )}
        </View>
    );
}
