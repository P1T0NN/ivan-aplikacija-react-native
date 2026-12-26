// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// Rust answered 404: this person isn't in the organization anymore (removed or left after the list was loaded).
// Says so plainly, with a way back to the list, instead of the general "doesn't exist" error with a retry that
// would only fail again.
export function OrganizationMemberNotFound() {
    const { t } = useTranslation();

    const handleBackToMembers = () => {
        router.back();
    };

    return (
        <EmptyState
            className="pt-24"
            icon={{ ios: "person.crop.circle.badge.xmark", android: "person_off" }}
            title={t("OrganizationMemberPage.OrganizationMemberNotFound.title")}
            description={t("OrganizationMemberPage.OrganizationMemberNotFound.description")}
        >
            <Button variant="outline" onPress={handleBackToMembers}>
                <Text>{t("OrganizationMemberPage.OrganizationMemberNotFound.backToMembers")}</Text>
            </Button>
        </EmptyState>
    );
}
