// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// EXPO IMPORTS
import { SymbolView } from "expo-symbols";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { THEME } from "@/lib/theme";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// HOOKS
import { useColorScheme } from "@/hooks/useColorScheme";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type OrganizationErrorOrNoPermissionProps = {
    // The organization query. Failed: its error with a retry. Otherwise: the user's role lacks the permission.
    organizationQuery: Pick<UseQueryResult, "error" | "refetch" | "isRefetching">;
    // Above the message, e.g. the screen's title, so the screen keeps its look.
    header?: React.ReactElement;
    // The no-permission text, to name what's missing ("You can't see the members"). Generic text when left out.
    noPermissionTitle?: string;
    noPermissionDescription?: string;
};

// The whole screen when an organization screen can't show its content: the organization failed to load (error with a
// retry), or the user's role doesn't allow it (a lock and an explanation, instead of the 403 Rust would send).
// Use it on any organization screen that needs a permission or the organization itself.
// A ScrollView with contentInsetAdjustmentBehavior, so on iOS it sits below the floating native header; wrapped in
// <View collapsable={false}>, so it can be a native tab's first child.
export function OrganizationErrorOrNoPermission({
    organizationQuery,
    header,
    noPermissionTitle,
    noPermissionDescription,
}: OrganizationErrorOrNoPermissionProps) {
    const { t } = useTranslation();

    const theme = THEME[useColorScheme()];

    const titleLabel =
        noPermissionTitle ??
        t("OrganizationsFeature.OrganizationErrorOrNoPermission.noPermissionTitle");
    const descriptionLabel =
        noPermissionDescription ??
        t("OrganizationsFeature.OrganizationErrorOrNoPermission.noPermissionDescription");

    return (
        <View collapsable={false} className="flex-1 bg-background">
            <ScrollView contentInsetAdjustmentBehavior="automatic">
                {header}

                {organizationQuery.error ? (
                    <ErrorComponent query={organizationQuery} className="pt-16" />
                ) : (
                    <View className="items-center gap-4 px-8 pt-16">
                        <View className="size-20 items-center justify-center rounded-full bg-muted">
                            <SymbolView
                                name={{ ios: "lock.fill", android: "lock" }}
                                size={32}
                                tintColor={theme.mutedForeground}
                            />
                        </View>

                        <View className="max-w-xs items-center gap-1.5">
                            <Text className="text-center text-lg font-semibold">{titleLabel}</Text>
                            <Text variant="muted" className="text-center">
                                {descriptionLabel}
                            </Text>
                        </View>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}
