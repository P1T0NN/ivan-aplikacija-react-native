// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type {
    FetchMyOwnedOrganizationsResponse,
    OwnedOrganization,
} from "@/features/organizations/types/organizationsTypes";

/**
 * Every organization the signed-in user owns, archived ones included, active first. Active ones block
 * deleting their account. Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchMyOwnedOrganizationsQuery(): Promise<OwnedOrganization[]> {
    return rustApiFetch<FetchMyOwnedOrganizationsResponse>(
        RUST_API_ROUTE_PATHS.organizations.fetchMyOwnedOrganizations,
    ).match(
        (ownedOrganizationsResponse) => ownedOrganizationsResponse.organizations,
        throwAppError(),
    );
}
