// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { leaderboardsQueryKeys } from "@/features/leaderboards/data/leaderboardsQueryKeysData";

// SCHEMAS
import { updateOrganizationLeaderboardSchema } from "@/features/leaderboards/schemas/updateLeaderboardSchema";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toLeaderboardRewards } from "@/features/leaderboards/utils/toLeaderboardRewards";

// TYPES
import type { UpdateOrganizationLeaderboardOutputSchema } from "@/features/leaderboards/schemas/updateLeaderboardSchema";

/**
 * Changes the organization's leaderboard, the one that ranks its teams: its name, what it ranks by, and the prize for the
 * lead of the first team. Only for the owner (Rust's canEditLeaderboard).
 * `mutate({ organizationId, ...changes })`: only what changed is sent, and the rest stays as it is. An empty prize ("")
 * removes it.
 * Rust answers 204; 403 if the user isn't the owner (anymore), 404 if they aren't a member anymore, 422 if the name or the
 * prize is too long (the schema catches that first).
 */
export const updateOrganizationLeaderboard = appMutationOptions({
    mutationFn: ({ organizationId, name, metric, prize }: UpdateOrganizationLeaderboardOutputSchema) =>
        rustApiFetch<null>(RUST_API_ROUTE_PATHS.leaderboards.updateOrganizationLeaderboard(organizationId), {
            method: "PATCH",
            body: { name, metric, rewards: toLeaderboardRewards(prize) },
        }).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.NOT_A_MEMBER_ANYMORE",
            }),
        ),
    schema: updateOrganizationLeaderboardSchema,
    // Every month of it: the name, and what it ranks by, change in past months too.
    invalidates: ({ organizationId }) => leaderboardsQueryKeys.organizationLeaderboard(organizationId),
});
