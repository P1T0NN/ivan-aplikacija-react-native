// REACT NATIVE IMPORTS
import { View } from "react-native";

// EXPO IMPORTS
import { useLocalSearchParams } from "expo-router";

// LIBRARIES
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/betterAuth/client/authClient";
import { useAppMutation } from "@/lib/tanstackQuery/useAppMutation";

// COMPONENTS
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Spinner } from "@/components/ui/custom-components/spinner/spinner";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationYouIndicator } from "@/features/organizations/components/organization-you-indicator/organization-you-indicator";

// HOOKS
import { useCurrentOrganization } from "@/features/organizations/hooks/useCurrentOrganization";

// MUTATIONS
import { addTeamMember } from "@/features/teams/mutations/addTeamMember";

// TYPES
import type { MemberNotInTeam } from "@/features/teams/types/teamsTypes";

type OrganizationTeamAddMembersCardProps = {
    member: MemberNotInTeam;
};

// Someone who isn't in the team yet, with "Add". No "Are you sure?": they can be removed again. The card goes
// away once Rust added them. Each card has its own spinner, so several people can be added one after another.
export function OrganizationTeamAddMembersCard({ member }: OrganizationTeamAddMembersCardProps) {
    const { t } = useTranslation();

    const { id: organizationId } = useCurrentOrganization();
    const { teamId } = useLocalSearchParams<{ teamId: string }>();
    const { data: session } = authClient.useSession();

    // The owner can be missing from the team, so they can find themselves here: that card gets a "You" tag.
    const isCurrentUser = member.userId === session?.user.id;

    const addTeamMemberMutation = useAppMutation(addTeamMember, {
        successMessage: t("OrganizationTeamAddMembersPage.OrganizationTeamAddMembersCard.added", {
            name: member.name,
        }),
    });

    const handleAddTeamMember = () => {
        addTeamMemberMutation.mutate({ organizationId, teamId, userId: member.userId });
    };

    return (
        <View className="mx-5 mb-3 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4">
            <OrganizationMemberAvatar name={member.name} image={member.image} />

            <View className="flex-1 flex-row items-center gap-2">
                <Text className="shrink text-base font-semibold" numberOfLines={1}>
                    {member.name}
                </Text>

                {isCurrentUser && <OrganizationYouIndicator />}
            </View>

            <Button
                size="sm"
                accessibilityLabel={t(
                    "OrganizationTeamAddMembersPage.OrganizationTeamAddMembersCard.addPerson",
                    { name: member.name },
                )}
                disabled={addTeamMemberMutation.isPending}
                onPress={handleAddTeamMember}
            >
                {addTeamMemberMutation.isPending && <Spinner />}
                <Text>{t("OrganizationTeamAddMembersPage.OrganizationTeamAddMembersCard.add")}</Text>
            </Button>
        </View>
    );
}
