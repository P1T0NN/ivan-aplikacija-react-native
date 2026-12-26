// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { leaderboardsQueryKeys } from "@/features/leaderboards/data/leaderboardsQueryKeysData";

// SCHEMAS
import { updateLeaderboardSchema } from "@/features/leaderboards/schemas/updateLeaderboardSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toLeaderboardRewards } from "@/features/leaderboards/utils/toLeaderboardRewards";

// TYPES
import type { UpdateLeaderboardOutputSchema } from "@/features/leaderboards/schemas/updateLeaderboardSchema";

/**
 * Changes a team's leaderboard: its name, what it ranks by, and the prize for first place.
 * Only for the team's lead and the owner (Rust's canEditLeaderboard).
 * `mutate({ organizationId, teamId, ...form.changes })`: only what changed is sent, and the rest stays as it is. An
 * empty prize ("") removes it.
 * Rust answers 204; 403 to anyone else in the team, 404 if the team is gone or the user may not see it, 422 if the name
 * or the prize is too long (the schema catches that first).
 */
export const updateLeaderboard = appMutationOptions({
    mutationFn: ({ organizationId, teamId, name, metric, prize }: UpdateLeaderboardOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.leaderboards.updateLeaderboard(organizationId, teamId), {
            method: "PATCH",
            body: { name, metric, rewards: toLeaderboardRewards(prize) },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Teams.LEAD_OR_OWNER_ONLY",
                404: "ErrorMessages.Teams.TEAM_NOT_FOUND",
            }),
        ),
    schema: updateLeaderboardSchema,
    // Every month of it: the name, and what it ranks by, change in past months too.
    invalidates: ({ organizationId, teamId }) => leaderboardsQueryKeys.teamLeaderboard(organizationId, teamId),
});
