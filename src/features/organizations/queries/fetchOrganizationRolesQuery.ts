// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// TYPES
import type {
    FetchOrganizationRolesResponse,
    OrganizationRole,
} from "@/features/organizations/types/organizationsTypes";
import type { OffsetPaginatedResult } from "@/features/pagination/types/paginationTypes";

/**
 * One page of the organization's roles, for the Roles tab: the owner role first, then the default role, then custom
 * roles by name. Brief info only (no permissions); the page size is set by Rust. Any member may call it; Rust answers
 * 404 if the user isn't a member. Pickers that need every role use fetchAllOrganizationRolesQuery instead.
 * Returns the shape LegendListOffset expects. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationRolesQuery(
    organizationId: string,
    page: number,
): Promise<OffsetPaginatedResult<OrganizationRole>> {
    const searchParams = new URLSearchParams({ page: String(page) });

    return rustApiFetch<FetchOrganizationRolesResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchOrganizationRoles(organizationId)}?${searchParams}`,
    ).match(
        (rolesResponse) => ({
            mode: "offset",
            items: rolesResponse.roles,
            page,
            limit: rolesResponse.pageSize,
            nextPage: rolesResponse.nextPage,
            totalItems: rolesResponse.total,
        }),
        (error) => {
            throw error;
        },
    );
}
