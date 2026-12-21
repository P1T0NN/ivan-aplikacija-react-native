// REACT NATIVE IMPORTS
import { ScrollView, View } from "react-native";

// EXPO IMPORTS
import { useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useQuery } from "@tanstack/react-query";
import { authClient } from "@/lib/betterAuth/client/authClient";

// COMPONENTS
import { ErrorComponent } from "@/features/errors/components/error-component/error-component";
import { OrganizationMemberActions } from "@/components/pages/(protected)/organization-member/organization-member-actions/organization-member-actions";
import { OrganizationMemberDetails } from "@/components/pages/(protected)/organization-member/organization-member-details";
import { OrganizationMemberHero } from "@/components/pages/(protected)/organization-member/organization-member-hero";
import { OrganizationMemberLoading } from "@/components/pages/(protected)/organization-member/loading/organization-member-loading";
import { OrganizationMemberNotFound } from "@/components/pages/(protected)/organization-member/organization-member-not-found";

// QUERIES
import { fetchOrganizationMemberQuery } from "@/features/organizations/queries/fetchOrganizationMemberQuery";
import { fetchOrganizationQuery } from "@/features/organizations/queries/fetchOrganizationQuery";
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { getErrorStatus } from "@/features/errors/utils/getErrorMessageKey";

// One member of an organization, opened from their card in the organization's Members tab: who they are (hero),
// facts about them, and what the signed-in user can do to them (change role, transfer ownership, remove, leave).
// Pushed over the organization (see app/(protected)/_layout.tsx), so the native header's "<" goes back to the members
// list. Opened by its URL, so both ids come as route params.
export default function OrganizationMemberPage() {
    const { organizationId, userId } = useLocalSearchParams<{
        organizationId: string;
        userId: string;
    }>();
    const { data: session } = authClient.useSession();

    const memberQuery = useQuery({
        queryKey: organizationsQueryKeys.organizationMember(organizationId, userId),
        queryFn: () => fetchOrganizationMemberQuery(organizationId, userId),
    });

    // The signed-in user's role and permissions here decide which actions show. Usually already cached by the
    // organization's layout, so no extra request.
    const organizationQuery = useQuery({
        queryKey: organizationsQueryKeys.organization(organizationId),
        queryFn: () => fetchOrganizationQuery(organizationId),
    });

    const member = memberQuery.data;
    const organization = organizationQuery.data;
    const isCurrentUser = member !== undefined && member.userId === session?.user.id;
    // 404: they left or were removed after the list was loaded. A retry wouldn't help, so it gets its own state.
    const isNotAMember = getErrorStatus(memberQuery.error) === 404;

    return (
        <ScrollView
            contentInsetAdjustmentBehavior="automatic"
            className="flex-1 bg-background"
            contentContainerClassName="pb-10"
        >
            {memberQuery.isPending && <OrganizationMemberLoading />}

            {isNotAMember && <OrganizationMemberNotFound />}

            {memberQuery.isError && !isNotAMember && (
                <ErrorComponent query={memberQuery} className="pt-24" />
            )}

            {member && (
                <View className="gap-8">
                    <OrganizationMemberHero member={member} isCurrentUser={isCurrentUser} />

                    <View className="gap-8 px-5">
                        <OrganizationMemberDetails member={member} />

                        {organization && (
                            <OrganizationMemberActions
                                organization={organization}
                                member={member}
                                isCurrentUser={isCurrentUser}
                            />
                        )}
                    </View>
                </View>
            )}
        </ScrollView>
    );
}
