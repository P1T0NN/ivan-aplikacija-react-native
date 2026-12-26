// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";

// UTILS
import { formatLongDate } from "@/utils/formatLongDate";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type OrganizationMemberDetailsProps = {
    member: OrganizationMember;
};

// A grouped card of facts about the member, like iOS Settings: role, when they joined (the full date, since there's
// room here) and email.
export function OrganizationMemberDetails({ member }: OrganizationMemberDetailsProps) {
    const { t, i18n } = useTranslation();

    const roleValue = member.isOwner
        ? t("OrganizationMemberPage.OrganizationMemberDetails.owner")
        : member.roleName;

    const joinedLabel = formatLongDate(member.joinedAt, i18n.language);

    return (
        <SectionCard title={t("OrganizationMemberPage.OrganizationMemberDetails.title")}>
            <ListRow
                label={t("OrganizationMemberPage.OrganizationMemberDetails.role")}
                icon={{ ios: "person.crop.circle", android: "account_circle" }}
                value={roleValue}
            />

            <ListRow
                label={t("OrganizationMemberPage.OrganizationMemberDetails.joined")}
                icon={{ ios: "calendar", android: "calendar_today" }}
                value={joinedLabel}
                hasSeparator
            />

            <ListRow
                label={t("OrganizationMemberPage.OrganizationMemberDetails.email")}
                icon={{ ios: "envelope", android: "mail" }}
                value={member.email}
                hasSeparator
            />
        </SectionCard>
    );
}
