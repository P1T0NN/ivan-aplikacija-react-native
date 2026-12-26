// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// The organization's name and link (@slug), read-only, like iOS Settings. They're changed on Edit Organization
// ("Edit" in the header, with edit_organization); the link never changes, so links that use it keep working.
export function OrganizationSettingsDetails() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    const slugLabel = `@${organization.slug}`;

    return (
        <SectionCard title={t("OrganizationSettingsPage.OrganizationSettingsDetails.title")}>
            <ListRow
                label={t("OrganizationSettingsPage.OrganizationSettingsDetails.name")}
                icon={{ ios: "building.2", android: "corporate_fare" }}
                value={organization.name}
            />

            <ListRow
                label={t("OrganizationSettingsPage.OrganizationSettingsDetails.link")}
                icon={{ ios: "link", android: "link" }}
                value={slugLabel}
                hasSeparator
            />
        </SectionCard>
    );
}
