// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

/**
 * One member of an organization: name, email, photo, role and when they joined.
 * Rust answers 404 if that user isn't a member (or the signed-in user isn't), 403 if the signed-in user's role can't
 * view members. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationMemberQuery(
    organizationId: string,
    userId: string,
): Promise<OrganizationMember> {
    return rustApiFetch<OrganizationMember>(
        RUST_API_ROUTE_PATHS.organizations.fetchOrganizationMember(organizationId, userId),
    ).match(
        (member) => member,
        (error) => {
            throw error;
        },
    );
}
