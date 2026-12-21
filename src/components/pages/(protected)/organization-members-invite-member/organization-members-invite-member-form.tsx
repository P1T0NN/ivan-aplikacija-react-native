// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { useLocalSearchParams } from "expo-router";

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

// MUTATIONS
import { createOrganizationInvitation } from "@/features/organizations/mutations/createOrganizationInvitation";

// The email field, "Send invitation" and why it failed. The field shows the mutation's field error and sends on the
// keyboard's Send key, so the field, the button and the mutation stay together here.
// Rust gives the same answer whether or not the email has an account, so the form can't say "sent": the toast says
// it's on its way if they have one. The field empties after each send, so several people can be invited in a row.
export function OrganizationMembersInviteMemberForm() {
    const { t } = useTranslation();

    const { organizationId } = useLocalSearchParams<{ organizationId: string }>();

    const [email, setEmail] = useState("");

    const createOrganizationInvitationMutation = useAppMutation(createOrganizationInvitation, {
        successMessage: t("OrganizationMembersInviteMemberPage.OrganizationMembersInviteMemberForm.invitationSent"),
    });

    // Shared by the button at the bottom and the one in the header (HeaderSubmitButton).
    const isSubmitDisabled = createOrganizationInvitationMutation.isPending;

    const handleSendInvitation = () => {
        createOrganizationInvitationMutation.mutate({ organizationId, email }, { onSuccess: () => setEmail("") });
    };

    return (
        <View className="gap-4">
            <HeaderSubmitButton action="send" disabled={isSubmitDisabled} onPress={handleSendInvitation} />

            <FormInput
                label={t("OrganizationMembersInviteMemberPage.OrganizationMembersInviteMemberForm.emailLabel")}
                error={createOrganizationInvitationMutation.fieldErrors.email}
                value={email}
                onChangeText={setEmail}
                placeholder={t("OrganizationMembersInviteMemberPage.OrganizationMembersInviteMemberForm.emailPlaceholder")}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                autoFocus
                returnKeyType="send"
                editable={!createOrganizationInvitationMutation.isPending}
                onSubmitEditing={handleSendInvitation}
            />

            <Button
                size="lg"
                disabled={isSubmitDisabled}
                onPress={handleSendInvitation}
            >
                {createOrganizationInvitationMutation.isPending && <Spinner />}
                <Text>
                    {t("OrganizationMembersInviteMemberPage.OrganizationMembersInviteMemberForm.sendInvitation")}
                </Text>
            </Button>

            {/* Why it failed (already a member, role changed), under the button. */}
            <ErrorMessage
                message={createOrganizationInvitationMutation.errorMessage}
                className="text-center"
            />
        </View>
    );
}
