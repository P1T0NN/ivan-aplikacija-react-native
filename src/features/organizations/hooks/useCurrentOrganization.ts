// REACT IMPORTS
import { createContext, use } from "react";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

// The open organization and the signed-in user's role in it. Filled by CurrentOrganizationProvider.
export const CurrentOrganizationContext = createContext<OrganizationDetails | null>(null);

// The open organization, in any screen under (organization)/[organizationId]: its tabs and the screens opened over them.
// Always loaded, and re-renders when it's refetched (a new name, a changed role).
// Tabs need it for the id too: switching tabs carries no URL params, so useLocalSearchParams has no organizationId there.
// Throws anywhere else: that's a setup bug.
export function useCurrentOrganization() {
    const organization = use(CurrentOrganizationContext);

    if (organization === null) {
        throw new Error("useCurrentOrganization is only for screens in (organization)/[organizationId].");
    }

    return organization;
}
