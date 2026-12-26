// COMPONENTS
import { OrganizationHomeEveryonesSales } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-everyones-sales";
import { OrganizationHomeYourSales } from "@/components/pages/(protected)/(organization)/(tabs)/index/organization-home-your-sales";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// The sales on the organization's Home: everyone's for a role that may see them (view_member_sales), otherwise the user's
// own, which everyone may see. Without the Members tab (view_members) this is also the only way to their own sales.
export function OrganizationHomeSales() {
    const organization = useCurrentOrganization();

    const canViewEveryonesSales = hasOrganizationPermission(organization, "view_member_sales");

    if (canViewEveryonesSales) return <OrganizationHomeEveryonesSales />;

    return <OrganizationHomeYourSales />;
}
