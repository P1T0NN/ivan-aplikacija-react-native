// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { FetchMyLedTeamsResponse, LedTeam } from "@/features/teams/types/teamsTypes";

/**
 * Every team the signed-in user leads, in all their organizations (not in deleted ones), by organization, then name.
 * Each needs a new lead before they can delete their account. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMyLedTeamsQuery(): Promise<LedTeam[]> {
    return rustApiFetch<FetchMyLedTeamsResponse>(RUST_API_ROUTE_PATHS.teams.fetchMyLedTeams).match(
        (ledTeamsResponse) => ledTeamsResponse.teams,
        throwAppError(),
    );
}
