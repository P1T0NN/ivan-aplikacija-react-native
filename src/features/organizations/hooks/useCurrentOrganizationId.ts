// REACT IMPORTS
import { createContext, use } from "react";

// The id of the organization that's open, given to its tabs by its layout (my-organizations/[organizationId]).
// SYSTEM DESIGN: tabs read the id from here, not from useLocalSearchParams. Only the screen opened by the URL gets
// the route's params; switching tabs in the tab bar is a plain tab switch with no URL, so the other tabs got no
// organizationId and asked Rust for /organizations/undefined (400). The layout always has it, so it hands it down.
// The cost is that a tab only works inside that layout, which is the only place tabs live anyway.
export const CurrentOrganizationIdContext = createContext<string | null>(null);

// The open organization's id, in any of its tabs. Throws outside the organization's layout: that's a setup bug.
export function useCurrentOrganizationId() {
    const organizationId = use(CurrentOrganizationIdContext);

    if (organizationId === null) {
        throw new Error(
            "useCurrentOrganizationId is only for screens inside my-organizations/[organizationId].",
        );
    }

    return organizationId;
}
