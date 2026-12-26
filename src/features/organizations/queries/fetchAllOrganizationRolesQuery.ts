// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type {
    FetchAllOrganizationRolesResponse,
    OrganizationRole,
} from "@/features/organizations/types/organizationsTypes";

/**
 * Every role of the organization in one request, in Rust's order (owner, default, then by name), for pickers such as
 * "Change role". Not paginated: the Roles list screen uses the paginated endpoint instead.
 * Any member may call it; Rust answers 404 if the user isn't a member. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchAllOrganizationRolesQuery(
    organizationId: string,
): Promise<OrganizationRole[]> {
    return rustApiFetch<FetchAllOrganizationRolesResponse>(
        RUST_API_ROUTE_PATHS.organizations.fetchAllOrganizationRoles(organizationId),
    ).match(
        (rolesResponse) => rolesResponse.roles,
        throwAppError(),
    );
}
