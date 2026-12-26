// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { hasOrganizationPermission } from "@/features/organizations/utils/hasOrganizationPermission";

// What can be managed on a page of its own, one card with a row for each: "Manage roles" (manage_roles) and "Manage sale
// fields" (edit_organization). Each row shows only with its permission; without either, nothing shows. The rows only open
// those pages, which request the roles and the fields themselves, so Settings never loads them.
export function OrganizationSettingsManage() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();
    const organizationId = organization.id;

    const canManageRoles = hasOrganizationPermission(organization, "manage_roles");
    const canManageSaleFields = hasOrganizationPermission(organization, "edit_organization");

    const handleManageRoles = () => {
        router.push({
            pathname: "/[organizationId]/roles",
            params: { organizationId },
        });
    };

    const handleManageSaleFields = () => {
        router.push({
            pathname: "/[organizationId]/sale-fields",
            params: { organizationId },
        });
    };

    if (!canManageRoles && !canManageSaleFields) return null;

    return (
        <SectionCard title={t("OrganizationSettingsPage.OrganizationSettingsManage.title")}>
            {canManageRoles && (
                <ListRow
                    label={t("OrganizationSettingsPage.OrganizationSettingsManage.manageRoles")}
                    description={t("OrganizationSettingsPage.OrganizationSettingsManage.manageRolesDescription")}
                    icon={{ ios: "shield", android: "shield" }}
                    accessory="chevron"
                    onPress={handleManageRoles}
                />
            )}

            {canManageSaleFields && (
                <ListRow
                    label={t("OrganizationSettingsPage.OrganizationSettingsManage.manageSaleFields")}
                    description={t("OrganizationSettingsPage.OrganizationSettingsManage.manageSaleFieldsDescription")}
                    icon={{ ios: "list.bullet.rectangle", android: "list_alt" }}
                    // Only below "Manage roles".
                    hasSeparator={canManageRoles}
                    accessory="chevron"
                    onPress={handleManageSaleFields}
                />
            )}
        </SectionCard>
    );
}
