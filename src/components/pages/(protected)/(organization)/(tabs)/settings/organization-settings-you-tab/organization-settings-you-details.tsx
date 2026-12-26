// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// UTILS
import { formatMonthYear } from "@/utils/formatMonthYear";

// A grouped card of facts about the organization, like iOS Settings: the user's role and when it was created.
export function OrganizationSettingsYouDetails() {
    const { t, i18n } = useTranslation();

    const organization = useCurrentOrganization();

    const createdLabel = formatMonthYear(organization.createdAt, i18n.language);

    return (
        <SectionCard title={t("OrganizationSettingsPage.OrganizationSettingsYouDetails.title")}>
            <ListRow
                label={t("OrganizationSettingsPage.OrganizationSettingsYouDetails.yourRole")}
                icon={{ ios: "person.crop.circle", android: "account_circle" }}
                value={organization.roleName}
            />

            <ListRow
                label={t("OrganizationSettingsPage.OrganizationSettingsYouDetails.created")}
                icon={{ ios: "calendar", android: "calendar_today" }}
                value={createdLabel}
                hasSeparator
            />
        </SectionCard>
    );
}
