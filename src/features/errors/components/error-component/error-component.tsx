// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// LIB
import { THEME } from "@/lib/theme";

// UTILS
import { cn } from "@/utils/cn";
import { getErrorMessageKey } from "@/features/errors/utils/getErrorMessageKey";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type ErrorComponentProps = {
    // The useQuery result that failed: its error is shown, and "Try again" refetches it.
    query: Pick<UseQueryResult, "error" | "refetch" | "isRefetching">;
    // Where it sits, e.g. "flex-1" to center it on a whole screen.
    className?: string;
};

// The one way to show that something failed to load: icon, short title, the human-readable
// message and a retry. Centered, so it fits a full screen or a section alike.
// Takes the whole query, so callers don't write a retry handler or a spinner flag each time.
export function ErrorComponent({ query, className }: ErrorComponentProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const handleRetry = () => {
        query.refetch();
    };

    // Nothing failed (yet), so there's nothing to show.
    if (!query.error) return null;

    return (
        <View
            accessibilityRole="alert"
            className={cn("items-center justify-center gap-4 p-6", className)}
        >
            <View className="size-14 items-center justify-center rounded-full bg-destructive/10">
                <SymbolView
                    name={{
                        ios: "exclamationmark.triangle",
                        android: "warning",
                    }}
                    size={26}
                    tintColor={theme.destructive}
                />
            </View>

            <View className="max-w-xs items-center gap-1">
                <Text className="text-center text-lg font-semibold">
                    {t("ErrorsFeature.ErrorComponent.couldnTLoadThis")}
                </Text>

                <Text variant="muted" className="text-center">
                    {t(getErrorMessageKey(query.error))}
                </Text>
            </View>

            <Button variant="outline" disabled={query.isRefetching} onPress={handleRetry}>
                {query.isRefetching && <Spinner />}
                <Text>{t("ErrorsFeature.ErrorComponent.tryAgain")}</Text>
            </Button>
        </View>
    );
}
