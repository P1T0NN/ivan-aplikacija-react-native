// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationJoinCodeResponse } from "@/features/organizations/types/organizationsTypes";

/**
 * The organization's current join code, for sharing. Needs edit_organization (whoever may regenerate it may see it).
 * Rust answers 404 if the user isn't a member, 403 without the permission.
 * Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationJoinCodeQuery(organizationId: string): Promise<string> {
    return rustApiFetch<OrganizationJoinCodeResponse>(
        RUST_API_ROUTE_PATHS.organizations.fetchOrganizationJoinCode(organizationId),
    ).match(
        (joinCodeResponse) => joinCodeResponse.joinCode,
        throwAppError(),
    );
}
