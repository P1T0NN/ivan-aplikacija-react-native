// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type AddTeamMemberInput = {
    organizationId: string;
    teamId: string;
    userId: string;
};

/**
 * Adds a member of the organization to the team (201). Only for the team's lead and the owner, who can also add
 * themselves. Rust answers 403 to anyone else, 404 if the team is gone or the person left the organization, 409 if
 * they're already in the team.
 */
export const addTeamMember = appMutationOptions({
    mutationFn: ({ organizationId, teamId, userId }: AddTeamMemberInput) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.teams.addTeamMember(organizationId, teamId), {
            method: "POST",
            body: { userId },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Teams.LEAD_OR_OWNER_ONLY",
                404: "ErrorMessages.Teams.MEMBER_OR_TEAM_NOT_FOUND",
                409: "ErrorMessages.Teams.ALREADY_IN_TEAM",
            }),
        ),
    // Every teams list too: member counts, the team's members, and "Joined" when the owner adds themselves.
    invalidates: ({ organizationId }) => teamsQueryKeys.organizationTeams(organizationId),
});
