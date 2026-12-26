// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { TeamDetails } from "@/features/teams/types/teamsTypes";

/**
 * One team, with the same fields as one item of the teams list, plus whether the user may manage it (its lead or the
 * owner), leave it (in the team, but not its lead) and see its sales. For the team's members and roles with view_all_teams; for anyone
 * else Rust answers 404, as if there were no such team.
 * Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchTeamQuery(organizationId: string, teamId: string): Promise<TeamDetails> {
    return rustApiFetch<TeamDetails>(
        RUST_API_ROUTE_PATHS.teams.fetchTeam(organizationId, teamId),
    ).match((team) => team, throwAppError());
}
