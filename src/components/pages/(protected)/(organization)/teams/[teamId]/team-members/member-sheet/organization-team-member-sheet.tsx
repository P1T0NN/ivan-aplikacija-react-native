// REACT IMPORTS
import { useState } from "react";

// COMPONENTS
import { ControlledBottomSheet } from "@/components/ui/custom-components/controlled-bottom-sheet/controlled-bottom-sheet";
import { OrganizationTeamMemberActions } from "@/components/pages/(protected)/(organization)/teams/[teamId]/team-members/member-sheet/organization-team-member-actions";

// TYPES
import type { TeamMember } from "@/features/teams/types/teamsTypes";

type OrganizationTeamMemberSheetProps = {
    // Whose actions to show; null closes the sheet.
    member: TeamMember | null;
    onClose: () => void;
};

// The one sheet of the team members list, opened by tapping a member: what the lead or owner can do to them.
// One for the whole list, not one per card: removing a member removes their card, and a sheet inside it would go with it
// while still closing.
export function OrganizationTeamMemberSheet({ member, onClose }: OrganizationTeamMemberSheetProps) {
    const [previousMember, setPreviousMember] = useState(member);
    // Kept while the sheet closes, so it doesn't go blank on the way.
    const [shownMember, setShownMember] = useState(member);
    // Counts the openings, as the content's key: each one starts fresh, not on the last "Are you sure?" or its error.
    const [openCount, setOpenCount] = useState(0);

    const isOpen = member !== null;

    if (member !== previousMember) {
        setPreviousMember(member);

        if (member) {
            setShownMember(member);
            setOpenCount(openCount + 1);
        }
    }

    return (
        <ControlledBottomSheet isOpen={isOpen} onClose={onClose}>
            {shownMember && (
                <OrganizationTeamMemberActions
                    key={openCount}
                    member={shownMember}
                    onClose={onClose}
                />
            )}
        </ControlledBottomSheet>
    );
}
