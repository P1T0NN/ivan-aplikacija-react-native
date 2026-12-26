// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationDetails } from "@/features/organizations/types/organizationsTypes";

/**
 * One organization and the signed-in user's role and permissions in it.
 * Rust answers 404 when the user isn't a member, or the organization doesn't exist or is archived.
 * Pass as `queryFn`: it throws the `AppError` on failure, as TanStack Query expects.
 */
export function fetchOrganizationQuery(organizationId: string): Promise<OrganizationDetails> {
    return rustApiFetch<OrganizationDetails>(
        RUST_API_ROUTE_PATHS.organizations.fetchOrganization(organizationId),
    ).match(
        (organization) => organization,
        throwAppError(),
    );
}
