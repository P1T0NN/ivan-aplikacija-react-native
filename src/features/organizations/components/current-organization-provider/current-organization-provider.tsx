// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { OrganizationErrorOrNoPermission } from "@/features/organizations/components/organization-error-or-no-permission/organization-error-or-no-permission";

// HOOKS
import { CurrentOrganizationContext } from "@/features/organizations/hooks/useCurrentOrganization";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { getErrorStatus } from "@/features/errors/utils/getErrorMessageKey";

type CurrentOrganizationProviderProps = {
    organizationId: string;
    children: React.ReactNode;
};

// Fetches the open organization and gives it to the screen inside (useCurrentOrganization). The screen only renders once
// it's loaded, so no screen handles "still loading" or "failed" for it. Wrapped around every organization screen by
// app/(protected)/_layout.tsx; they share one cached query, so the screens after the first show at once.
export function CurrentOrganizationProvider({
    organizationId,
    children,
}: CurrentOrganizationProviderProps) {
    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });
    const organization = organizationQuery.data;

    // 404: not a member (anymore), or archived. Any other failed refresh keeps the screen with the data it has, so a
    // bad moment of the server doesn't throw away a half-filled form.
    const isOrganizationGone = getErrorStatus(organizationQuery.error) === 404;
    const hasFailedToLoad = organizationQuery.isError && organization === undefined;

    if (isOrganizationGone || hasFailedToLoad) {
        return <OrganizationErrorOrNoPermission organizationQuery={organizationQuery} />;
    }

    if (organization === undefined) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <Spinner size="large" />
            </View>
        );
    }

    return <CurrentOrganizationContext value={organization}>{children}</CurrentOrganizationContext>;
}
