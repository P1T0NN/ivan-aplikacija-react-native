// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { teamsQueryKeys } from "@/features/teams/data/teamsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type LeaveTeamInput = {
    organizationId: string;
    teamId: string;
};

/**
 * The signed-in user leaves the team; they stay in the organization and in their other teams. Anyone in the team may,
 * except its lead, who must make someone else the lead first.
 * Rust answers 204; 404 if the team is gone or they're not in it anymore, 409 for the lead (also if they became the lead
 * meanwhile).
 */
export const leaveTeam = appMutationOptions({
    mutationFn: ({ organizationId, teamId }: LeaveTeamInput) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.teams.leaveTeam(organizationId, teamId), {
            method: "POST",
        }).match(
            () => undefined,
            throwAppError({
                404: "ErrorMessages.Teams.TEAM_NOT_FOUND",
                409: "ErrorMessages.Teams.LEAD_CANNOT_LEAVE",
            }),
        ),
    // The teams list (without view_all_teams the team is gone from it) and the team, for someone who still sees it.
    invalidates: ({ organizationId }) => teamsQueryKeys.organizationTeams(organizationId),
});
