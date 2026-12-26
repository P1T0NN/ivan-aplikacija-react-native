// REACT IMPORTS
import { useState } from "react";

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
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { createTeam } from "@/features/teams/mutations/createTeam";

// UTILS
import { getTeamHref } from "@/features/teams/utils/getTeamHref";

// The team's name, an optional description, "Create team" and why it failed. On success it opens the new team.
export function OrganizationTeamsCreateTeamForm() {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const createTeamMutation = useAppMutation(createTeam, {
        successMessage: t("OrganizationTeamsCreateTeamPage.OrganizationTeamsCreateTeamForm.teamCreated"),
        // Replaces this form, so "<" on the new team goes back to the teams list, not to a filled-in form.
        onSuccess: ({ teamId }) => router.replace(getTeamHref(organizationId, teamId)),
    });

    // Shared by the button at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = createTeamMutation.isPending;

    const handleCreateTeam = () => {
        createTeamMutation.mutate({ organizationId, name, description });
    };

    return (
        <View className="gap-6">
            <HeaderSubmitButton action="create" disabled={isSubmitDisabled} onPress={handleCreateTeam} />

            <FormInput
                label={t("OrganizationTeamsCreateTeamPage.OrganizationTeamsCreateTeamForm.nameLabel")}
                error={createTeamMutation.fieldErrors.name}
                value={name}
                onChangeText={setName}
                placeholder={t("OrganizationTeamsCreateTeamPage.OrganizationTeamsCreateTeamForm.namePlaceholder")}
                autoCapitalize="words"
                // Rust's limit.
                maxLength={50}
                autoFocus
                returnKeyType="done"
                editable={!createTeamMutation.isPending}
            />

            <FormInput
                label={t("OrganizationTeamsCreateTeamPage.OrganizationTeamsCreateTeamForm.descriptionLabel")}
                error={createTeamMutation.fieldErrors.description}
                value={description}
                onChangeText={setDescription}
                placeholder={t(
                    "OrganizationTeamsCreateTeamPage.OrganizationTeamsCreateTeamForm.descriptionPlaceholder",
                )}
                autoCapitalize="sentences"
                // Rust's limit.
                maxLength={100}
                // Tall enough for all of it; "done" closes the keyboard instead of adding an empty line.
                multiline
                submitBehavior="blurAndSubmit"
                returnKeyType="done"
                textAlignVertical="top"
                className="h-24 py-2 sm:h-24"
                editable={!createTeamMutation.isPending}
            />

            <View className="gap-4">
                <Button size="lg" disabled={isSubmitDisabled} onPress={handleCreateTeam}>
                    {createTeamMutation.isPending && <Spinner />}
                    <Text>
                        {t("OrganizationTeamsCreateTeamPage.OrganizationTeamsCreateTeamForm.createTeam")}
                    </Text>
                </Button>

                {/* Why it failed (name taken, not the owner anymore), under the button. */}
                <ErrorMessage message={createTeamMutation.errorMessage} className="text-center" />
            </View>
        </View>
    );
}
