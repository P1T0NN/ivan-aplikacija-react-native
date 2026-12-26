// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// Rust answered 404: this role was deleted after the list was loaded. Says so plainly, with a way back to the list,
// instead of the general "doesn't exist" error with a retry that would only fail again.
export function OrganizationRoleNotFound() {
    const { t } = useTranslation();

    const handleBackToRoles = () => {
        router.back();
    };

    return (
        <EmptyState
            className="pt-24"
            icon={{ ios: "shield.slash", android: "remove_moderator" }}
            title={t("OrganizationRolePage.OrganizationRoleNotFound.title")}
            description={t("OrganizationRolePage.OrganizationRoleNotFound.description")}
        >
            <Button variant="outline" onPress={handleBackToRoles}>
                <Text>{t("OrganizationRolePage.OrganizationRoleNotFound.backToRoles")}</Text>
            </Button>
        </EmptyState>
    );
}
