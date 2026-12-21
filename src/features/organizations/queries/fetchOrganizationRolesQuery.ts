// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// TYPES
import type {
    FetchOrganizationRolesResponse,
    OrganizationRole,
} from "@/features/organizations/types/organizationsTypes";

/**
 * The organization's roles, in Rust's order (owner, default, then by name), for the "Change role" picker.
 * One request: Rust requires `?page=` on this endpoint, so it asks for the first page (up to Rust's page size).
 * Rust answers 404 if the user isn't a member. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationRolesQuery(
    organizationId: string,
): Promise<OrganizationRole[]> {
    const searchParams = new URLSearchParams({ page: "1" });

    return rustApiFetch<FetchOrganizationRolesResponse>(
        `${RUST_API_ROUTE_PATHS.organizations.fetchOrganizationRoles(organizationId)}?${searchParams}`,
    ).match(
        (rolesResponse) => rolesResponse.roles,
        (error) => {
            throw error;
        },
    );
}
