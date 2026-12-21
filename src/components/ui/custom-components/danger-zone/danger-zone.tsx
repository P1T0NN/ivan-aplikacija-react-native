// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { ReactNode } from "react";

type DangerZoneProps = {
    // What's in here and whether it can be undone. Left out: "Actions here are permanent…".
    description?: string;
    // The dangerous actions, e.g. a red ConfirmActionButton or a red Button. Several stack with a gap.
    children: ReactNode;
};

// The section for hard-to-undo actions (delete an account, delete an organization), set apart so nobody wanders in
// by accident: a red-bordered, faintly red card with a warning icon, a red "Danger zone" title and a line about what
// happens, then the actions. Put it last on the screen.
export function DangerZone({ description, children }: DangerZoneProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const descriptionLabel = description ?? t("CustomComponents.DangerZone.description");

    return (
        <View className="gap-4 rounded-2xl border border-destructive/50 bg-destructive/5 p-4">
            <View className="flex-row items-start gap-3">
                <SymbolView
                    name={{ ios: "exclamationmark.triangle.fill", android: "warning" }}
                    size={20}
                    tintColor={theme.destructive}
                />

                <View className="flex-1 gap-1">
                    <Text className="font-semibold uppercase text-destructive">
                        {t("CustomComponents.DangerZone.title")}
                    </Text>
                    <Text variant="muted">{descriptionLabel}</Text>
                </View>
            </View>

            <View className="gap-3">{children}</View>
        </View>
    );
}
