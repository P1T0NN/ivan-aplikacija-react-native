// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";
import { toOffsetPaginatedResult } from "@/features/pagination/utils/toOffsetPaginatedResult";

// TYPES
import type { FetchOrganizationTeamsResponse, Team } from "@/features/teams/types/teamsTypes";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

/**
 * One page of the organization's teams, sorted by name, each with its lead, member count and whether the signed-in
 * user is in it; the page size is set by Rust. Any member may call it, but without view_all_teams only gets
 * (and counts) the teams they're in; Rust answers 404 if the user isn't a member of the organization.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationTeamsQuery(
    organizationId: string,
    page: number,
): Promise<OffsetPaginatedResult<Team>> {
    const searchParams = new URLSearchParams({ page: String(page) });

    return rustApiFetch<FetchOrganizationTeamsResponse>(
        `${RUST_API_ROUTE_PATHS.teams.fetchOrganizationTeams(organizationId)}?${searchParams}`,
    ).match(
        (teamsResponse) => toOffsetPaginatedResult(teamsResponse.teams, page, teamsResponse),
        throwAppError(),
    );
}
