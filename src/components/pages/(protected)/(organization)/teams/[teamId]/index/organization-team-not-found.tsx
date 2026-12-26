// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { EmptyState } from "@/components/ui/custom-components/empty-state/empty-state";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

// Rust answered 404: the team was deleted, or the user isn't in it (anymore) and can't see all teams. Rust doesn't say
// which, so the text covers both. With a way back to the list,
// instead of the general error with a retry that would only fail again.
export function OrganizationTeamNotFound() {
    const { t } = useTranslation();

    const handleBackToTeams = () => {
        router.back();
    };

    return (
        <EmptyState
            className="pt-24"
            icon={{ ios: "person.3", android: "groups" }}
            title={t("OrganizationTeamPage.OrganizationTeamNotFound.title")}
            description={t("OrganizationTeamPage.OrganizationTeamNotFound.description")}
        >
            <Button variant="outline" onPress={handleBackToTeams}>
                <Text>{t("OrganizationTeamPage.OrganizationTeamNotFound.backToTeams")}</Text>
            </Button>
        </EmptyState>
    );
}
