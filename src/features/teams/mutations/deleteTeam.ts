// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type DeleteTeamInput = {
    organizationId: string;
    teamId: string;
};

/**
 * Deletes the team for good: unlike an organization, it can't be restored. Its members stay in the organization. Only for
 * the organization's owner, not the team's lead.
 * Rust answers 204; 403 if the user isn't the owner, 404 if the team is already gone.
 */
export const deleteTeam = appMutationOptions({
    mutationFn: ({ organizationId, teamId }: DeleteTeamInput) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.teams.deleteTeam(organizationId, teamId), {
            method: "DELETE",
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Teams.TEAM_NOT_FOUND",
            }),
        ),
    // The organization's teams, and the teams the user leads (Delete account).
    invalidates: () => organizationsQueryKeys.organizations(),
});
