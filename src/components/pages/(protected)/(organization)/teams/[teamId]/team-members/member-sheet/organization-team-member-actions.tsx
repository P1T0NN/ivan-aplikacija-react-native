// REACT IMPORTS
import { useState } from "react";

// REACT NATIVE IMPORTS
import { View } from "react-native";

// LIBRARIES
import { useTranslation } from "react-i18next";

// COMPONENTS
import { Text } from "@/components/ui/text";
import { ListRow } from "@/components/ui/custom-components/list-row/list-row";
import { SectionCard } from "@/components/ui/custom-components/section-card/section-card";
import { OrganizationMemberAvatar } from "@/features/organizations/components/organization-member-avatar/organization-member-avatar";
import { OrganizationTeamMemberRemove } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-members/member-sheet/organization-team-member-remove";
import { OrganizationTeamMemberTransferLead } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-members/member-sheet/organization-team-member-transfer-lead";

// TYPES
import type { TeamMember } from "@/features/teams/types/teamsTypes";

type OrganizationTeamMemberActionsProps = {
    // Never the team's lead: Rust refuses both actions on them.
    member: TeamMember;
    onClose: () => void;
};

// Inside the member's sheet: who it is, "Make team lead" and "Remove from team". Tapping one asks "Are you sure?" in the
// same sheet, instead of the usual dialog (ConfirmActionButton): on Android that opens behind a native sheet.
export function OrganizationTeamMemberActions({ member, onClose }: OrganizationTeamMemberActionsProps) {
    const { t } = useTranslation();

    // The action waiting for its "Are you sure?"; null shows both.
    const [actionToConfirm, setActionToConfirm] = useState<"transferLead" | "remove" | null>(null);

    const handleTransferLead = () => {
        setActionToConfirm("transferLead");
    };

    const handleRemove = () => {
        setActionToConfirm("remove");
    };

    const handleCancel = () => {
        setActionToConfirm(null);
    };

    if (actionToConfirm === "transferLead") {
        return (
            <OrganizationTeamMemberTransferLead
                member={member}
                onCancel={handleCancel}
                onClose={onClose}
            />
        );
    }

    if (actionToConfirm === "remove") {
        return (
            <OrganizationTeamMemberRemove
                member={member}
                onCancel={handleCancel}
                onClose={onClose}
            />
        );
    }

    return (
        <View className="gap-5">
            <View className="flex-row items-center gap-3">
                <OrganizationMemberAvatar name={member.name} image={member.image} />
                <Text className="flex-1 text-lg font-semibold" numberOfLines={1}>
                    {member.name}
                </Text>
            </View>

            <SectionCard>
                <ListRow
                    label={t("OrganizationTeamMembersPage.OrganizationTeamMemberActions.makeLead")}
                    icon={{ ios: "star", android: "star" }}
                    onPress={handleTransferLead}
                />
                <ListRow
                    label={t("OrganizationTeamMembersPage.OrganizationTeamMemberActions.remove")}
                    icon={{ ios: "person.badge.minus", android: "person_remove" }}
                    destructive
                    hasSeparator
                    onPress={handleRemove}
                />
            </SectionCard>
        </View>
    );
}
