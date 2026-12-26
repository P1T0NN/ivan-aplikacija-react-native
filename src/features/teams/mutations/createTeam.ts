// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// SCHEMAS
import { createTeamSchema } from "@/features/teams/schemas/createTeamSchema";

// TYPES
import type { CreateTeamOutputSchema } from "@/features/teams/schemas/createTeamSchema";
import type { CreateTeamResponse } from "@/features/teams/types/teamsTypes";

/**
 * Creates a team in the organization. Only its owner can; they become the team's lead and first member.
 * `mutate({ organizationId, name, description })` with the raw values: the schema trims and checks them.
 * Rust answers 201 with the new team's id; 404 if the user isn't a member anymore, 403 if they aren't the owner, 409 if
 * another team of the organization already has that name (ignoring case), 422 if the name or description is too long
 * (the schema catches that first).
 */
export const createTeam = appMutationOptions({
    mutationFn: ({ organizationId, name, description }: CreateTeamOutputSchema) =>
        rustApiFetch<CreateTeamResponse>(RUST_API_ROUTE_PATHS.teams.createTeam(organizationId), {
            method: "POST",
            body: { name, description },
        }).match(
            (createdTeam) => createdTeam,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
                409: "ErrorMessages.Teams.TEAM_NAME_TAKEN",
            }),
        ),
    schema: createTeamSchema,
    // The organization's teams, and the teams the user leads (Delete account): they lead the new one.
    invalidates: () => organizationsQueryKeys.organizations(),
});
