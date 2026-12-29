// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationSubscription } from "@/features/subscriptions/types/subscriptionsTypes";

/**
 * Whether one organization is open or locked and, only for its owner, its subscription. For any member, also while it's
 * locked. Rust answers 404 if the user isn't a member, or the organization is archived.
 * Pass as `queryFn`: it throws the `AppError` on failure.
 */
export function fetchOrganizationSubscriptionQuery(organizationId: string): Promise<OrganizationSubscription> {
    return rustApiFetch<OrganizationSubscription>(
        RUST_API_ROUTE_PATHS.subscriptions.fetchOrganizationSubscription(organizationId),
    ).match((organizationSubscription) => organizationSubscription, throwAppError());
}
