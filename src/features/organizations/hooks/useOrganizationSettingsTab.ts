// REACT IMPORTS
import { createContext, use } from "react";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// TYPES
import type { OrganizationSettingsTab } from "@/features/organizations/types/organizationsTypes";

type OrganizationSettingsTabContextValue = {
    selectedSettingsTab: OrganizationSettingsTab;
    setSelectedSettingsTab: (settingsTab: OrganizationSettingsTab) => void;
};

// Which part of the organization's Settings is open (You or Organization), kept by its layout
// ((organization)/[organizationId]/(tabs)) and not by the Settings screen: the "Edit" button in the native header belongs
// to the layout, and only shows on Organization.
export const OrganizationSettingsTabContext =
    createContext<OrganizationSettingsTabContextValue | null>(null);

// The open part, how to open another, and whether this role may open Organization: only one that can change something
// there. Always You for a role that can't, even if Organization was picked before the role changed.
// Throws outside the organization's layout: that's a setup bug.
export function useOrganizationSettingsTab() {
    const organization = useCurrentOrganization();
    const organizationSettingsTab = use(OrganizationSettingsTabContext);

    if (organizationSettingsTab === null) {
        throw new Error(
            "useOrganizationSettingsTab is only for an organization's tabs, (organization)/[organizationId]/(tabs).",
        );
    }

    const { selectedSettingsTab, setSelectedSettingsTab } = organizationSettingsTab;

    const canOpenOrganizationTab =
        organization.isOwner ||
        hasOrganizationPermission(organization, "edit_organization") ||
        hasOrganizationPermission(organization, "manage_roles");
    
    const allowedSettingsTab: OrganizationSettingsTab = canOpenOrganizationTab ? selectedSettingsTab : "you";

    return { selectedSettingsTab: allowedSettingsTab, setSelectedSettingsTab, canOpenOrganizationTab };
}
