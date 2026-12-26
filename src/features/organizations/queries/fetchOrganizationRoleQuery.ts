// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationRoleDetails } from "@/features/organizations/types/organizationsTypes";

/**
 * One role with its permissions, for the role's edit screen. The owner role's list is empty: it has every permission.
 * Any member may call it; Rust answers 404 if the user isn't a member or the role isn't this organization's (e.g. it
 * was deleted).
 * Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationRoleQuery(
    organizationId: string,
    roleId: string,
): Promise<OrganizationRoleDetails> {
    return rustApiFetch<OrganizationRoleDetails>(
        RUST_API_ROUTE_PATHS.organizations.fetchOrganizationRole(organizationId, roleId),
    ).match(
        (role) => role,
        throwAppError(),
    );
}
