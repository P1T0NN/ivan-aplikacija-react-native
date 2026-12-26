// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationMemberDetails } from "@/features/organizations/types/organizationsTypes";

/**
 * One member of an organization: name, email, photo, role, when they joined, and what the signed-in user may do to them
 * (change role, transfer ownership, remove, leave).
 * Rust answers 404 if that user isn't a member (or the signed-in user isn't), 403 if the signed-in user's role can't
 * view members. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationMemberQuery(
    organizationId: string,
    userId: string,
): Promise<OrganizationMemberDetails> {
    return rustApiFetch<OrganizationMemberDetails>(
        RUST_API_ROUTE_PATHS.organizations.fetchOrganizationMember(organizationId, userId),
    ).match(
        (member) => member,
        throwAppError(),
    );
}
