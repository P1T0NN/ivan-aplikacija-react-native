// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { router } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { FormInput } from "@/components/ui/custom-components/form/form-input";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { HeaderSubmitButton } from "@/components/ui/custom-components/header-submit-button/header-submit-button";
import { ErrorMessage } from "@/features/errors/components/error-message/error-message";

// HOOKS
import { useFormChanges } from "@/hooks/useFormChanges";
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { updateTeam } from "@/features/teams/mutations/updateTeam";

// TYPES
import type { Team } from "@/features/teams/types/teamsTypes";

type OrganizationTeamEditFormProps = {
    team: Team;
};

// The team's name and description, and Save, disabled until something changed. Emptying the description removes it.
// Saving goes back to the team's page, which shows the change.
export function OrganizationTeamEditForm({ team }: OrganizationTeamEditFormProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const form = useFormChanges({ name: team.name, description: team.description ?? "" });

    const updateTeamMutation = useAppMutation(updateTeam, {
        successMessage: t("OrganizationTeamEditTeamPage.OrganizationTeamEditForm.teamSaved"),
        // Back to the team before the refetch, so the change shows where the user came from.
        onSuccess: () => router.back(),
    });

    // Shared by the Save at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = !form.isDirty || updateTeamMutation.isPending;

    const handleNameChange = (name: string) => {
        form.setValue("name", name);
    };

    const handleDescriptionChange = (description: string) => {
        form.setValue("description", description);
    };

    const handleSave = () => {
        updateTeamMutation.mutate({ organizationId, teamId: team.id, ...form.changes });
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="save" disabled={isSubmitDisabled} onPress={handleSave} />

            <FormInput
                label={t("OrganizationTeamEditTeamPage.OrganizationTeamEditForm.nameLabel")}
                error={updateTeamMutation.fieldErrors.name}
                value={form.values.name}
                onChangeText={handleNameChange}
                autoCapitalize="words"
                // Rust's limit.
                maxLength={50}
                returnKeyType="done"
                editable={!updateTeamMutation.isPending}
            />

            <FormInput
                label={t("OrganizationTeamEditTeamPage.OrganizationTeamEditForm.descriptionLabel")}
                error={updateTeamMutation.fieldErrors.description}
                value={form.values.description}
                onChangeText={handleDescriptionChange}
                placeholder={t("OrganizationTeamEditTeamPage.OrganizationTeamEditForm.descriptionPlaceholder")}
                autoCapitalize="sentences"
                // Rust's limit.
                maxLength={100}
                // Tall enough for all of it; "done" closes the keyboard instead of adding an empty line.
                multiline
                submitBehavior="blurAndSubmit"
                returnKeyType="done"
                textAlignVertical="top"
                className="h-24 py-2 sm:h-24"
                editable={!updateTeamMutation.isPending}
            />

            <View className="gap-4">
                <Button size="lg" disabled={isSubmitDisabled} onPress={handleSave}>
                    {updateTeamMutation.isPending && <Spinner />}
                    <Text>{t("OrganizationTeamEditTeamPage.OrganizationTeamEditForm.save")}</Text>
                </Button>

                {/* Why it failed (name taken, not the lead anymore), under the button. */}
                <ErrorMessage message={updateTeamMutation.errorMessage} className="text-center" />
            </View>
        </View>
    );
}
