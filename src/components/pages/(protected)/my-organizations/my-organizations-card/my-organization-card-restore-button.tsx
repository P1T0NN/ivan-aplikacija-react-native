// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";

// MUTATIONS
import { restoreOrganization } from "@/features/organizations/mutations/restoreOrganization";

// TYPES
import type { MyOrganization } from "@/features/organizations/types/organizationsTypes";

type MyOrganizationCardRestoreButtonProps = {
    organization: MyOrganization;
};

// "Restore" on an archived organization's card (only its owner sees archived ones). No "Are you sure?": restoring
// loses nothing, it brings the organization back exactly as it was. Once the list refreshes, the card is a normal,
// tappable one again.
export function MyOrganizationCardRestoreButton({ organization }: MyOrganizationCardRestoreButtonProps) {
    const { t } = useTranslation();

    const restoreOrganizationMutation = useAppMutation(restoreOrganization, {
        successMessage: t("MyOrganizationsPage.MyOrganizationCardRestoreButton.organizationRestored", {
            organizationName: organization.name,
        }),
    });

    const handleRestoreOrganization = () => {
        restoreOrganizationMutation.mutate(organization.id);
    };

    return (
        <Button
            size="sm"
            variant="outline"
            disabled={restoreOrganizationMutation.isPending}
            onPress={handleRestoreOrganization}
        >
            {restoreOrganizationMutation.isPending && <Spinner />}
            <Text>{t("MyOrganizationsPage.MyOrganizationCardRestoreButton.restore")}</Text>
        </Button>
    );
}
