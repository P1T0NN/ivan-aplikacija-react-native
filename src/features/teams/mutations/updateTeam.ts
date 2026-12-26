// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// SCHEMAS
import { updateTeamSchema } from "@/features/teams/schemas/updateTeamSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { UpdateTeamOutputSchema } from "@/features/teams/schemas/updateTeamSchema";

/**
 * Changes a team's name and/or description. Only for the team's lead and the owner.
 * `mutate({ organizationId, teamId, ...form.changes })`: only what changed is sent, and the rest stays as it is. An
 * empty description ("") removes it.
 * Rust answers 204; 403 to anyone else in the team, 404 if the team is gone or the user may not see it, 409 if another
 * team of the organization already has that name (ignoring case), 422 if the name or description is too long (the schema
 * catches that first).
 */
export const updateTeam = appMutationOptions({
    mutationFn: ({ organizationId, teamId, name, description }: UpdateTeamOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.teams.updateTeam(organizationId, teamId), {
            method: "PATCH",
            body: { name, description },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Teams.LEAD_OR_OWNER_ONLY",
                404: "ErrorMessages.Teams.TEAM_NOT_FOUND",
                409: "ErrorMessages.Teams.TEAM_NAME_TAKEN",
            }),
        ),
    schema: updateTeamSchema,
    // The team's page, the teams list, which shows both and is sorted by name, and the teams the user leads (Delete
    // account).
    invalidates: () => organizationsQueryKeys.organizations(),
});
