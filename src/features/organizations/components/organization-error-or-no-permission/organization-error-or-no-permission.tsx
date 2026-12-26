// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";

// TYPES
import type { UseQueryResult } from "@tanstack/react-query";

type OrganizationErrorOrNoPermissionProps = {
    // Only when the organization failed to load (CurrentOrganizationProvider): its error with a retry. Left out: the
    // user's role lacks the permission.
    organizationQuery?: Pick<UseQueryResult, "error" | "refetch" | "isRefetching">;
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

                {organizationQuery?.error ? (
                    <ErrorComponent query={organizationQuery} className="pt-16" />
                ) : (
                    <EmptyState
                        icon={{ ios: "lock.fill", android: "lock" }}
                        title={titleLabel}
                        description={descriptionLabel}
                    />
                )}
            </ScrollView>
        </View>
    );
}
