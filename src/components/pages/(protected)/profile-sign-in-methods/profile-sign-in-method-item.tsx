// REACT NATIVE IMPORTS
import { View } from "react-native";

// COMPONENTS
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";

// TYPES
import type { ReactNode } from "react";

type ProfileSignInMethodItemProps = {
    // Logo or symbol, ~20px.
    icon: ReactNode;
    label: string;
    // Second line: the email, or whether it's connected. Empty while that loads.
    detail: string;
    // Draws a line above the item. Every item but the first.
    hasSeparator?: boolean;
    // Right side: Connect / Disconnect, or muted text when there's nothing to do.
    action: ReactNode;
};

// One way to sign in: logo, name, what it's connected to, and what the user can do with it.
export function ProfileSignInMethodItem({
    icon,
    label,
    detail,
    hasSeparator = false,
    action,
}: ProfileSignInMethodItemProps) {
    return (
        <View>
            {/* w-auto: Separator's w-full plus the margin would overflow the card. */}
            {hasSeparator && <Separator className="ml-14 w-auto" />}

            {/* flex-wrap: a full-width child of `action` (an error message) drops onto its own line below. */}
            <View className="min-h-16 flex-row flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3">
                <View className="size-7 items-center justify-center">{icon}</View>

                <View className="flex-1 gap-0.5">
                    <Text className="font-medium">{label}</Text>

                    <Text variant="muted" numberOfLines={1}>
                        {detail}
                    </Text>
                </View>

                {action}
            </View>
        </View>
    );
}
