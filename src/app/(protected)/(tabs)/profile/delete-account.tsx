// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";

// COMPONENTS
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { KeyboardFormLayout } from "@/components/ui/custom-components/keyboard-form-layout/keyboard-form-layout";
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { ProfileDeleteAccountArchivedWarning } from "@/components/pages/(protected)/profile-delete-account/profile-delete-account-archived-warning";
import { ProfileDeleteAccountForm } from "@/components/pages/(protected)/profile-delete-account/profile-delete-account-form";
import { ProfileDeleteAccountHeader } from "@/components/pages/(protected)/profile-delete-account/profile-delete-account-header";
import { ProfileDeleteAccountOwnedOrganizations } from "@/components/pages/(protected)/profile-delete-account/profile-delete-account-owned-organizations";

// QUERIES
import { fetchMyOwnedOrganizationsQuery } from "@/features/organizations/queries/fetchMyOwnedOrganizationsQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// Delete account, pushed from Profile's Danger zone. What gets deleted, then one of two things:
// - The user still owns active organizations: those are listed, and nothing else can be done until they're
//   transferred or deleted. Rust would refuse to send the code (409), so the app checks first.
// - Otherwise: email a 6-digit code, enter it, and the account is deleted and the user signed out. Organizations
//   they deleted (archived) are deleted for good with it, so a warning names them first: they can't be restored after.
export default function ProfileDeleteAccountPage() {
    const ownedOrganizationsQuery = useQuery({
        queryKey: organizationsQueryKeys.myOwnedOrganizations(),
        queryFn: fetchMyOwnedOrganizationsQuery,
    });
    const ownedOrganizations = ownedOrganizationsQuery.data;

    // Undefined while loading. Active ones need a new owner first; archived ones go with the account.
    const activeOwnedOrganizations = ownedOrganizations?.filter(
        (ownedOrganization) => !ownedOrganization.isArchived,
    );
    const archivedOwnedOrganizations = ownedOrganizations?.filter(
        (ownedOrganization) => ownedOrganization.isArchived,
    );

    return (
        <KeyboardFormLayout position="top">
            <ProfileDeleteAccountHeader />

            {ownedOrganizationsQuery.isPending && (
                <View className="items-center pt-6">
                    <Spinner size="large" />
                </View>
            )}

            {ownedOrganizationsQuery.isError && <ErrorComponent query={ownedOrganizationsQuery} />}

            {activeOwnedOrganizations !== undefined && activeOwnedOrganizations.length > 0 && (
                <ProfileDeleteAccountOwnedOrganizations ownedOrganizations={activeOwnedOrganizations} />
            )}

            {activeOwnedOrganizations !== undefined && activeOwnedOrganizations.length === 0 && (
                <View className="gap-6">
                    {archivedOwnedOrganizations !== undefined && archivedOwnedOrganizations.length > 0 && (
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
