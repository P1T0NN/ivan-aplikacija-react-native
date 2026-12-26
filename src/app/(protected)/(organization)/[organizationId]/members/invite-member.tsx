// EXPO IMPORTS
import { Stack } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { FormHeader } from "@/components/ui/custom-components/form-header/form-header";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { OrganizationMembersInviteMemberForm } from "@/components/pages/(protected)/(organization)/members/invite-member/organization-members-invite-member-form";

// Invite someone to the organization by email, opened from the "+" on the Members tab (only with invite_members).
// The screen stays open after each invitation, so several people can be invited in a row; "<" goes back to the
// members list.
export default function OrganizationMembersInviteMemberPage() {
    const { t } = useTranslation();

    return (
        <KeyboardFormLayout>
            <Stack.Screen options={{ title: t("OrganizationMembersInviteMemberPage.title") }} />

            <FormHeader
                icon={{ ios: "envelope", android: "mail" }}
                title={t("OrganizationMembersInviteMemberPage.heading")}
                description={t("OrganizationMembersInviteMemberPage.description")}
            />

            <OrganizationMembersInviteMemberForm />
        </KeyboardFormLayout>
    );
}
