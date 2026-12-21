// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";

// COMPONENTS
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { MyOrganizationDetails } from "@/components/pages/(protected)/my-organization/my-organization-details";
import { MyOrganizationHero } from "@/components/pages/(protected)/my-organization/my-organization-hero";
import { MyOrganizationLoading } from "@/components/pages/(protected)/my-organization/my-organization-loading";
import { MyOrganizationPermissions } from "@/components/pages/(protected)/my-organization/my-organization-permissions";

// HOOKS
import { useCurrentOrganizationId } from "@/features/organizations/hooks/useCurrentOrganizationId";

// QUERIES
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// One organization's home page (the "Home" tab of its own tab bar, see _layout.tsx), opened from its card in the list:
// who it is (hero), facts about it, and what the user's role lets them do. Rust answers 404 when the user isn't a member or it's archived:
// shown as the error state.
export default function MyOrganizationPage() {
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
            {organizationQuery.isPending && <MyOrganizationLoading />}

            {organizationQuery.isError && (
                <ErrorComponent query={organizationQuery} className="pt-24" />
            )}

            {organization && (
                <View className="gap-8">
                    <MyOrganizationHero organization={organization} />

                    <View className="gap-6 px-5">
                        <MyOrganizationDetails organization={organization} />
                        <MyOrganizationPermissions organization={organization} />
                    </View>
                </View>
            )}
        </ScrollView>
    );
}
