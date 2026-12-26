// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// COMPONENTS
import { FormHeader } from "@/components/ui/custom-components/form-header/form-header";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { ProfileDeleteAccountArchivedWarning } from "@/components/pages/(protected)/(tabs)/profile/delete-account/profile-delete-account-archived-warning";
import { ProfileDeleteAccountForm } from "@/components/pages/(protected)/(tabs)/profile/delete-account/profile-delete-account-form";
import { ProfileDeleteAccountLedTeams } from "@/components/pages/(protected)/(tabs)/profile/delete-account/profile-delete-account-led-teams";
import { ProfileDeleteAccountOwnedOrganizations } from "@/components/pages/(protected)/(tabs)/profile/delete-account/profile-delete-account-owned-organizations";

// QUERIES
import { fetchMyOwnedOrganizationsQuery } from "@/features/organizations/queries/fetchMyOwnedOrganizationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";
import { fetchMyLedTeamsQuery } from "@/features/teams/queries/fetchMyLedTeamsQuery";
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// Delete account, pushed from Profile's Danger zone. What gets deleted, then one of two things:
// - The user still owns active organizations or leads teams: those are listed, and nothing else can be done until each
//   has a new owner or lead (or is deleted). Rust would refuse to send the code (409), so the app checks first.
// - Otherwise: email a 6-digit code, enter it, and the account is deleted and the user signed out. Organizations
//   they deleted (archived) are deleted for good with it, so a warning names them first: they can't be restored after.
export default function ProfileDeleteAccountPage() {
    const { t } = useTranslation();

    const ownedOrganizationsQuery = useQuery({
        queryKey: organizationsQueryKeys.myOwnedOrganizations(),
        queryFn: fetchMyOwnedOrganizationsQuery,
    });
    const ledTeamsQuery = useQuery({
        queryKey: teamsQueryKeys.myLedTeams(),
        queryFn: fetchMyLedTeamsQuery,
    });

    const ownedOrganizations = ownedOrganizationsQuery.data ?? [];
    const ledTeams = ledTeamsQuery.data ?? [];

    const isLoading = ownedOrganizationsQuery.isPending || ledTeamsQuery.isPending;
    const failedQuery = [ownedOrganizationsQuery, ledTeamsQuery].find((query) => query.isError);
    const hasLoaded = ownedOrganizationsQuery.data !== undefined && ledTeamsQuery.data !== undefined;

    // Active ones need a new owner first; archived ones go with the account.
    const activeOwnedOrganizations = ownedOrganizations.filter(
        (ownedOrganization) => !ownedOrganization.isArchived,
    );
    const archivedOwnedOrganizations = ownedOrganizations.filter(
        (ownedOrganization) => ownedOrganization.isArchived,
    );

    const ownsOrganizations = activeOwnedOrganizations.length > 0;
    const leadsTeams = ledTeams.length > 0;
    // Only once both are known: the form must not show while something could still be in the way.
    const canDeleteAccount = hasLoaded && !ownsOrganizations && !leadsTeams;

    return (
        <KeyboardFormLayout position="top">
            <FormHeader
                icon={{ ios: "exclamationmark.triangle.fill", android: "warning" }}
                title={t("ProfileDeleteAccountPage.heading")}
                description={t("ProfileDeleteAccountPage.description")}
                destructive
            />

            {isLoading && !failedQuery && (
                <View className="items-center pt-6">
                    <Spinner size="large" />
                </View>
            )}

            {failedQuery && <ErrorComponent query={failedQuery} />}

            {hasLoaded && ownsOrganizations && (
                <ProfileDeleteAccountOwnedOrganizations ownedOrganizations={activeOwnedOrganizations} />
            )}

            {hasLoaded && leadsTeams && <ProfileDeleteAccountLedTeams ledTeams={ledTeams} />}

            {canDeleteAccount && (
                <View className="gap-6">
                    {archivedOwnedOrganizations.length > 0 && (
                        <ProfileDeleteAccountArchivedWarning
                            archivedOrganizations={archivedOwnedOrganizations}
                        />
                    )}

                    <ProfileDeleteAccountForm />
                </View>
            )}
        </KeyboardFormLayout>
    );
}
