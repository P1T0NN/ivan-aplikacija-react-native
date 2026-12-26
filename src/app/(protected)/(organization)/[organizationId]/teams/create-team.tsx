// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { FormHeader } from "@/components/ui/custom-components/form-header/form-header";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { OrganizationTeamsCreateTeamForm } from "@/components/pages/(protected)/(organization)/teams/create-team/organization-teams-create-team-form";

// Create a team (name and description), opened from the "+" on the organization's Teams tab and from its empty state
// (only for the owner). Opens the new team once it's created; "<" goes back without creating.
export default function OrganizationTeamsCreateTeamPage() {
    const { t } = useTranslation();

    return (
        <KeyboardFormLayout>
            <Stack.Screen options={{ title: t("OrganizationTeamsCreateTeamPage.title") }} />

            <FormHeader
                icon={{ ios: "person.3", android: "groups" }}
                title={t("OrganizationTeamsCreateTeamPage.heading")}
                description={t("OrganizationTeamsCreateTeamPage.description")}
            />

            <OrganizationTeamsCreateTeamForm />
        </KeyboardFormLayout>
    );
}
