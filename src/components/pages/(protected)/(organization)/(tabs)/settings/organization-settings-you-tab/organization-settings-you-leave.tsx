// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { DangerZone } from "@/components/ui/custom-components/danger-zone/danger-zone";
import { OrganizationLeaveButton } from "@/features/organizations/components/organization-leave-button/organization-leave-button";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// The end of Settings' You part: "Leave organization" in the Danger zone card, for every member. It's here and not only
// on the user's own member page, because that one needs view_members. The owner can't leave, so they read what to do first
// instead.
export function OrganizationSettingsYouLeave() {
    const { t } = useTranslation();

    const organization = useCurrentOrganization();

    if (organization.isOwner) {
        return (
            <Text variant="muted" className="px-1">
                {t("OrganizationSettingsPage.OrganizationSettingsYouLeave.ownerCannotLeave")}
            </Text>
        );
    }

    return (
        <DangerZone description={t("OrganizationSettingsPage.OrganizationSettingsYouLeave.description")}>
            <OrganizationLeaveButton />
        </DangerZone>
    );
}
