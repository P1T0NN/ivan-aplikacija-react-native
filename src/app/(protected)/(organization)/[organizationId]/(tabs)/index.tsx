// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// COMPONENTS
import { OrganizationHomeHeader } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-header";
import { OrganizationHomeSales } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-sales";
import { RecordSaleButton } from "@/features/sales/components/record-sale-button/record-sale-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// The organization's Home tab: which organization it is, "Record a sale" first because it's what most people open it for, then
// how the sales are going, with the teams' leaderboard between them. What the user's role lets them do is in Settings (settings.tsx).
export default function OrganizationPage() {
    const { id: organizationId } = useCurrentOrganization();

    return (
        // collapsable={false}: NativeTabs needs the scroll view as the screen's first native child.
        <View collapsable={false} className="flex-1 bg-background">
            <ScrollView
                contentInsetAdjustmentBehavior="automatic"
                contentContainerClassName="gap-6 px-5 pb-10 pt-4"
            >
                <OrganizationHomeHeader />

                <RecordSaleButton organizationId={organizationId} />

                <OrganizationHomeSales />
            </ScrollView>
        </View>
    );
}
