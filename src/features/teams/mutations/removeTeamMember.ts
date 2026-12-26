// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type RemoveTeamMemberInput = {
    organizationId: string;
    teamId: string;
    userId: string;
};

/**
 * Removes a member from the team (204); they stay in the organization. Only for the team's lead and the owner. Rust
 * answers 403 to anyone else, 404 if the team is gone or the person isn't in it anymore, 409 if they lead it (every
 * team always has a lead).
 */
export const removeTeamMember = appMutationOptions({
    mutationFn: ({ organizationId, teamId, userId }: RemoveTeamMemberInput) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.teams.removeTeamMember(organizationId, teamId, userId),
            { method: "DELETE" },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Teams.LEAD_OR_OWNER_ONLY",
                404: "ErrorMessages.Teams.TEAM_MEMBER_NOT_FOUND",
                409: "ErrorMessages.Teams.LEAD_CANNOT_BE_REMOVED",
            }),
        ),
    // Every teams list too: member counts, who can be added again, and "Joined" when the owner removes themselves.
    invalidates: ({ organizationId }) => teamsQueryKeys.organizationTeams(organizationId),
});
