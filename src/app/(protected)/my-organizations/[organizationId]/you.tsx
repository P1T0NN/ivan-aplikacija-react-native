// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";

// COMPONENTS
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { MyOrganizationYouDetails } from "@/components/pages/(protected)/my-organization-you/my-organization-you-details";
import { MyOrganizationYouHero } from "@/components/pages/(protected)/my-organization-you/my-organization-you-hero";
import { MyOrganizationYouLoading } from "@/components/pages/(protected)/my-organization-you/loading/my-organization-you-loading";
import { MyOrganizationYouPermissions } from "@/components/pages/(protected)/my-organization-you/my-organization-you-permissions";

// HOOKS
import { useCurrentOrganizationId } from "@/features/organizations/hooks/useCurrentOrganizationId";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// The organization's You tab (see _layout.tsx): the user's place in it. The organization (hero), the user's role and
// when it was created, and what that role lets them do. Rust answers 404 when the user isn't a member or it's
// archived: shown as the error state.
export default function MyOrganizationYouPage() {
    // From the layout, not the URL: switching tabs carries no params (useCurrentOrganizationId).
    const organizationId = useCurrentOrganizationId();

    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });

    const organization = organizationQuery.data;

    return (
        <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            className="flex-1 bg-background"
            contentContainerClassName="pb-10"
        >
            {organizationQuery.isPending && <MyOrganizationYouLoading />}

            {organizationQuery.isError && (
                <ErrorComponent query={organizationQuery} className="pt-24" />
            )}

            {organization && (
                <View className="gap-8">
                    <MyOrganizationYouHero organization={organization} />

                    <View className="gap-6 px-5">
                        <MyOrganizationYouDetails organization={organization} />
                        <MyOrganizationYouPermissions organization={organization} />
                    </View>
                </View>
            )}
        </ScrollView>
    );
}
