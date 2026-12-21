// LIBRARIES
import { RUST_API_ROUTE_PATHS } from "@/lib/api/apiConfig";
import { rustApiFetch } from "@/lib/api/rustApiFetch";
import { appMutationOptions } from "@/lib/tanstackQuery/appMutationOptions";

// QUERIES
import { organizationsQueryKeys } from "@/features/organizations/data/organizationsQueryKeysData";

// UTILS
import { throwAppError } from "@/features/errors/utils/throwAppError";

type TransferOrganizationOwnershipInput = {
    organizationId: string;
    // The member who becomes the owner.
    userId: string;
};

/**
 * The owner hands ownership to another member, and gets the default role themselves. Only the owner can.
 * Rust answers 403 if the user isn't the owner, 404 if the new owner isn't a member, 409 if they picked themselves or
 * the organization changed meanwhile.
 * Not optimistic: an important action, so "Transferred" only shows once it really happened.
 */
export const transferOrganizationOwnership = appMutationOptions({
    mutationFn: ({ organizationId, userId }: TransferOrganizationOwnershipInput) =>
        rustApiFetch<null>(
            RUST_API_ROUTE_PATHS.organizations.transferOrganizationOwnership(organizationId),
            { method: "POST", body: { userId } },
        ).match(
            () => undefined,
            throwAppError({
                403: "ErrorMessages.Organizations.ACTION_NOT_ALLOWED",
                404: "ErrorMessages.Organizations.MEMBER_NOT_FOUND",
                409: "ErrorMessages.Organizations.OWNERSHIP_TRANSFER_CONFLICT",
            }),
        ),
    // Both members' roles and the signed-in user's permissions change: all organization data.
    invalidates: () => organizationsQueryKeys.organizations(),
});
