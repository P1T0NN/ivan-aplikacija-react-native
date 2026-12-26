// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// The organization's name, link (@slug) and time zone, read-only, like iOS Settings. The name is changed on Edit
// Organization ("Edit" in the header, with edit_organization). The link never changes, so links that use it keep working,
// and neither does the time zone, because past months would then start and end at another time.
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

            <ListRow
                label={t("OrganizationSettingsPage.OrganizationSettingsDetails.timeZone")}
                icon={{ ios: "clock", android: "schedule" }}
                value={t(`OrganizationsData.${organization.timeZone}`)}
                hasSeparator
            />
        </SectionCard>
    );
}
