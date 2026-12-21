// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { optimisticMutationOptions } from "@/lib/tanstackQuery/optimisticMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

// TYPES
import type { OrganizationMember } from "@/features/organizations/types/organizationsTypes";

type RemoveOrganizationMemberInput = {
    organizationId: string;
    userId: string;
};

/**
 * Removes a member from the organization. Needs remove_members.
 * Rust answers 404 if they're already gone, 403 without the permission, 409 for the owner (never removable).
 * Optimistic: the member leaves every members list (and its count) at once.
 */
export const removeOrganizationMember = optimisticMutationOptions({
    mutationFn: ({ organizationId, userId }: RemoveOrganizationMemberInput) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.removeOrganizationMember(organizationId, userId),
            { method: "DELETE" },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.MEMBER_NOT_FOUND",
                409: "ErrorMessages.Organizations.OWNER_CHANGE_NEEDS_TRANSFER",
            }),
        ),
    removeFromPages: {
        queryKey: ({ organizationId }) => organizationsQueryKeys.organizationMembers(organizationId),
        isItemToRemove: (member: OrganizationMember, { userId }) => member.userId === userId,
    },
    // The organizations list too (member counts).
    invalidates: () => organizationsQueryKeys.organizations(),
});
